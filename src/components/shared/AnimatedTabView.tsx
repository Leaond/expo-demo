import type { ReactNode } from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { PanResponderGestureState } from 'react-native'
import { Animated, Easing, PanResponder, StyleSheet, View, useWindowDimensions } from 'react-native'
import type { NavigationState, Route, SceneRendererProps } from 'react-native-tab-view'

type Props<T extends Route> = {
  navigationState: NavigationState<T>
  onIndexChange: (index: number) => void
  renderScene: (props: SceneRendererProps & { route: T }) => ReactNode
  renderTabBar: (props: SceneRendererProps & { navigationState: NavigationState<T> }) => ReactNode
}

const DEAD_ZONE = 12
// 点击切换的滑动时长：与系统「动画程序时长缩放」无关，保证不同设备上都有稳定的滑动效果
const getDuration = (distance: number) => Math.min(480, 240 + Math.abs(distance) * 80)

/**
 * 替代 TabView 的轻量分页容器：
 * 原生 pager 的切换动画时长会随系统动画缩放加速（0.5x 时几乎瞬切），这里改用 JS 时间线驱动横向位移动画，
 * TabBar 复用 react-native-tab-view 的组件，并通过 position 与页面位移保持同步。
 */
export default function AnimatedTabView<T extends Route>({
  navigationState,
  onIndexChange,
  renderScene,
  renderTabBar,
}: Props<T>) {
  const { width, height } = useWindowDimensions()
  const { index, routes } = navigationState
  const count = routes.length

  const scrollX = useRef(new Animated.Value(-index * width)).current
  const targetIndexRef = useRef(index)
  const dragStartRef = useRef(0)
  // 已挂载的页面索引，模拟 TabView 的 lazy，避免一次性请求所有分类
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([index]))

  const stateRef = useRef({ width, height, routes, onIndexChange })
  useEffect(() => {
    stateRef.current = { width, height, routes, onIndexChange }
  })

  const markLoaded = useCallback((from: number, to: number) => {
    const start = Math.max(0, Math.min(from, to))
    const end = Math.min(stateRef.current.routes.length - 1, Math.max(from, to))
    setLoaded((prev) => {
      let next: Set<number> | null = null
      for (let i = start; i <= end; i++) {
        if (!prev.has(i)) {
          next ??= new Set(prev)
          next.add(i)
        }
      }
      return next ?? prev
    })
  }, [])

  // 预加载相邻页面，滑动时目标页已有内容
  useEffect(() => {
    markLoaded(index - 1, index + 1)
  }, [index, markLoaded])

  // 外部直接修改 index 时立即定位（自身的点击/滑动切换会先更新 targetIndexRef，不会走到这里）
  useEffect(() => {
    if (index === targetIndexRef.current) return
    targetIndexRef.current = index
    markLoaded(index, index)
    scrollX.stopAnimation()
    scrollX.setValue(-index * stateRef.current.width)
  }, [index, markLoaded, scrollX])

  // 屏幕宽度变化时对齐到当前页
  useEffect(() => {
    scrollX.stopAnimation()
    scrollX.setValue(-targetIndexRef.current * width)
  }, [scrollX, width])

  const animateTo = useCallback(
    (target: number) => {
      const w = stateRef.current.width
      if (!w) return
      scrollX.stopAnimation((value) => {
        const from = -value / w
        Animated.timing(scrollX, {
          toValue: -target * w,
          duration: getDuration(target - from),
          easing: Easing.out(Easing.cubic),
          useNativeDriver: false,
        }).start()
      })
    },
    [scrollX],
  )

  const jumpTo = useCallback(
    (key: string) => {
      const state = stateRef.current
      const target = state.routes.findIndex((route) => route.key === key)
      const from = targetIndexRef.current
      if (target < 0 || target === from) return
      targetIndexRef.current = target
      markLoaded(from, target)
      state.onIndexChange(target)
      animateTo(target)
    },
    [animateTo, markLoaded],
  )

  const panResponder = useMemo(() => {
    const shouldMove = (gesture: PanResponderGestureState) => {
      const { routes: currentRoutes, width: w } = stateRef.current
      const max = currentRoutes.length - 1
      if (max <= 0 || !w) return false
      const isHorizontal =
        Math.abs(gesture.dx) > Math.abs(gesture.dy) * 2 &&
        Math.abs(gesture.vx) > Math.abs(gesture.vy) * 2
      if (!isHorizontal) return false
      const current = targetIndexRef.current
      return (gesture.dx >= DEAD_ZONE && current > 0) || (gesture.dx <= -DEAD_ZONE && current < max)
    }

    const settle = (gesture: PanResponderGestureState) => {
      const { routes: currentRoutes, width: w, onIndexChange: changeIndex } = stateRef.current
      const max = currentRoutes.length - 1
      if (max <= 0 || !w) return
      scrollX.stopAnimation((value) => {
        const position = -value / w
        let target: number
        if (Math.abs(gesture.vx) > 0.35 || Math.abs(gesture.dx) > w / 4) {
          target = gesture.dx < 0 ? Math.floor(position) + 1 : Math.ceil(position) - 1
        } else {
          target = Math.round(position)
        }
        target = Math.max(0, Math.min(max, target))
        if (target !== targetIndexRef.current) {
          targetIndexRef.current = target
          markLoaded(target, target)
          changeIndex(target)
        }
        const toValue = -target * w
        if (Math.abs(value - toValue) < 1) return
        Animated.timing(scrollX, {
          toValue,
          duration: getDuration(target - position),
          easing: Easing.out(Easing.cubic),
          useNativeDriver: false,
        }).start()
      })
    }

    return PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) => shouldMove(gesture),
      onMoveShouldSetPanResponderCapture: (_, gesture) => shouldMove(gesture),
      onPanResponderGrant: () => {
        scrollX.stopAnimation((value) => {
          dragStartRef.current = value
        })
      },
      onPanResponderMove: (_, gesture) => {
        const { routes: currentRoutes, width: w } = stateRef.current
        if (!w) return
        const min = -(currentRoutes.length - 1) * w
        scrollX.setValue(Math.max(min, Math.min(0, dragStartRef.current + gesture.dx)))
      },
      onPanResponderRelease: (_, gesture) => settle(gesture),
      onPanResponderTerminate: (_, gesture) => settle(gesture),
      onPanResponderTerminationRequest: () => true,
    })
  }, [markLoaded, scrollX])

  const position = useMemo(
    () =>
      scrollX.interpolate({
        inputRange: [-width * Math.max(count - 1, 1), 0],
        outputRange: [Math.max(count - 1, 0), 0],
        extrapolate: 'clamp',
      }),
    [count, scrollX, width],
  )

  const layout = useMemo(() => ({ width, height }), [width, height])
  const sceneProps = useMemo(() => ({ position, layout, jumpTo }), [position, layout, jumpTo])

  return (
    <View style={styles.container}>
      {renderTabBar({ ...sceneProps, navigationState })}
      <View style={styles.pager} {...panResponder.panHandlers}>
        <Animated.View
          style={[styles.pages, { width: width * count, transform: [{ translateX: scrollX }] }]}
        >
          {routes.map((route, i) => (
            <View key={route.key} style={[styles.page, { width }]}>
              {loaded.has(i) ? renderScene({ ...sceneProps, route }) : null}
            </View>
          ))}
        </Animated.View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  pager: { flex: 1, overflow: 'hidden' },
  pages: { flex: 1, flexDirection: 'row' },
  page: { height: '100%' },
})
