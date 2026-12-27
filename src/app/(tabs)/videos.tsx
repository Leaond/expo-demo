import AnimatedTabView from '@/components/shared/AnimatedTabView'
import { Loading } from '@/components/shared/Loading'
import { NetworkError } from '@/components/shared/NetworkError'
import NoData from '@/components/shared/NoData'
import VideoList from '@/components/videos/VideoList'
import useReducerFetchData from '@/hooks/useReducerFetchData'
import type { CategoriesResponse } from '@/types'
import { useMemo, useState } from 'react'
import { View } from 'react-native'
import { TabBar } from 'react-native-tab-view'

export default function Videos() {
  const [index, setIndex] = useState(0)
  const { data, loading, error, onReload } = useReducerFetchData<CategoriesResponse>('/categories')

  const routes = useMemo(
    () =>
      (data?.categories ?? []).map((item) => ({
        key: String(item.id),
        title: item.name,
      })),
    [data],
  )

  if (loading && !data) {
    return <Loading />
  }

  if (error && !data) {
    return <NetworkError onReload={onReload} />
  }

  if (routes.length === 0) {
    return <NoData tips="暂无课程分类" />
  }

  return (
    <AnimatedTabView
      navigationState={{ index, routes }}
      onIndexChange={setIndex}
      renderScene={({ route }) => (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
          <VideoList categoryId={route.key} />
        </View>
      )}
      renderTabBar={(props) => (
        <TabBar
          {...props}
          scrollEnabled
          style={{ backgroundColor: '#fff', elevation: 0 }}
          activeColor="#1677ff"
          inactiveColor="#666"
          indicatorStyle={{
            backgroundColor: '#1677ff',
            height: 3,
            borderRadius: 2,
          }}
          // scrollEnabled 时库默认每项宽度是屏宽的 2/5，这里固定为更紧凑的宽度
          tabStyle={{ width: 96, paddingHorizontal: 0, paddingVertical: 12 }}
          pressColor="rgba(22, 119, 255, 0.1)"
        />
      )}
    />
  )
}
