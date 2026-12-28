# 视频页 TabBar 宽度与切换动画优化复盘

> 涉及文件：`src/app/(tabs)/videos.tsx`、`src/components/shared/AnimatedTabView.tsx`（新增）、`src/components/videos/VideoList.tsx`
> 相关依赖：`react-native-tab-view@4.3.6`、`react-native-pager-view@9.0.7`、`react-native@0.88.1`、Expo SDK 58
> 验证环境：Android 模拟器（`emulator-5554`，wm size 900x1600 / density 320，即 450dp 宽；系统动画缩放 0.5x）

## 1. 背景

视频页 `videos.tsx` 的改造分两步：

1. 分类接口 `GET /categories` 驱动动态 TabBar，每个 Tab 对应一个 `VideoList`，按分类请求 `GET /categories/:id?page=&limit=` 渲染列表（`useLoadMore` 扩展了 `params` 参数）。
2. 根据使用反馈继续优化 TabBar 体验：**每项太宽**、**点击切换没有滑动感（迅速切换）**，并顺带修复列表中卡片布局异常。

本文档记录第 2 步的排查过程、根因分析、方案取舍与验证结果，便于后续复盘。

## 2. 问题现象

- TabBar 每一项占据约 2/5 屏宽（900px 屏幕上每项 360px），一屏只能看到约 2.5 个分类（前 3 个分类就被截断）。
- 点击 TabBar 切换分类时，页面内容与下划线几乎是「瞬间」换到目标，没有滑动过渡，体感突兀。

## 3. 排查过程与根因定位

### 3.1 TabBar 每项过宽

阅读 `node_modules/react-native-tab-view/src/TabBar.tsx` 中 `getComputedTabWidth`：

```ts
// 未显式设置 tabStyle.width 时
if (scrollEnabled) {
  return (layout.width / 5) * 2 // 每项固定为 2/5 屏宽
}
```

- 开启 `scrollEnabled` 后，库默认按屏宽的 2/5 计算每一项宽度，与分类数量无关，因此只有 6 个分类也会非常宽。
- `tabStyle` 支持显式数值 `width`，`getComputedTabWidth` 会优先使用它，同时它也会参与 `getTabBarWidth`、指示线宽度 `width = tabBarWidth / routes.length`、点击后自动居中滚动 `getScrollAmount` 的计算。
- `tabStyle: { width: 'auto' }` 在原生端存在指示线 transform 的已知问题（react-native-tab-view #12393），不采用。

### 3.2 点击切换「没有滑动感」

逐层核对「点击 → 切页」链路：

1. `TabBar` 点击项 → `jumpTo(route.key)`（PagerViewAdapter）。
2. `PagerViewAdapter.jumpTo`：`animationEnabled` 默认 `true`（来自 `TabView`），调用 `pagerRef.current?.setPage(index)`，随后**立即** `onIndexChange(index)`；父组件 `setIndex` 后，`useEffect` 中因 `indexRef.current !== index` 还会再调用一次 `setPage(index)`。
3. `react-native-pager-view` 在 Android 上是 Compose 实现（`ComposePagerView.kt`）：`setPage` → `setCurrentItem(page, true)` → `LaunchedEffect` 中 `pagerState.animateScrollToPage(page)`。
4. 结论：**原生滑动动画是存在的**，但 Compose 动画时长受系统「动画程序时长缩放」（`Settings.Global.ANIMATOR_DURATION_SCALE` / Compose `MotionDurationScale`）影响：
   - 模拟器当前为 `0.5`，切页动画被压缩到约 160ms，肉眼几乎等同于瞬切；
   - 实验验证：临时将 `animator_duration_scale` 调为 `5` 后连拍截图，能清晰截到「目标页只滑入一半」的中间帧（约 1.6s），测完已恢复为 `0.5`。
5. 顺带核对指示线：`TabBarIndicator` 内部 `styleList` 的 `start: 'x%'` 会被最后合入的 `{ start: flattenedPaddingStart }`（值为 0）覆盖，指示线实际由 `position` 插值出的 `translateX` 驱动，因此页面滑动时指示线是同步动画的，并非跳变。

### 3.3 附带发现的卡片布局 Bug

截图验证时发现课程卡片呈纵向排列（图片在上、文字在下、无内边距），与 `styles.item` 的 `flexDirection: 'row'`、`padding: 12` 预期不符。

- 原因：`<Link asChild>` 在 expo-router 中使用 `Slot`（`@radix-ui/react-slot` + RN shim），合并 props 时对 `style` 做对象展开 `{ ...slotStyle, ...childStyle }`；
- 子元素 `<Pressable style={({ pressed }) => [...]}>` 的 `style` 是函数，函数被展开成空对象，导致 Pressable 完全丢失样式；
- `styles.image`、`styles.info` 等内层样式不受影响，所以只有图片尺寸正常、外层布局丢失。

### 3.4 其他排查记录

- `react-native-tab-view` 在 Android / iOS 上的 Pager 是平台后缀入口（`Pager.android.tsx` / `Pager.ios.tsx`）导出的 `PagerViewAdapter`；`Pager.tsx` 导出的 `PanResponderAdapter` 只用于 web（依赖 JS `Animated.spring`，不适合作为原生端的替代方案，且未从包入口导出）。
- `TabView` 的 `lazy` 默认 `false`，需要显式开启；`renderScene` 通过 `position` 拿到 0~n-1 的连续插值，可驱动 TabBar 指示线与标签颜色过渡。

## 4. 方案取舍

| 问题     | 备选方案                                                                                                 | 结论                                                                                                                                            |
| -------- | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| 每项过宽 | 去掉 `scrollEnabled`，6 项平分宽度                                                                       | 放弃：450dp 屏每项约 75dp，5 字分类名（如「移动端开发」）加默认 padding 会挤压换行，小屏更严重                                                  |
| 每项过宽 | 保留 `scrollEnabled`，显式设置 `tabStyle.width`                                                          | **采用**：`width: 96` + `paddingHorizontal: 0`，5 个汉字 + 左右 margin（约 78dp）可完整显示，一屏约 4.7 项且可横向滚动、选中项自动居中          |
| 切换动画 | 继续用 `TabView` 原生 pager                                                                              | 放弃：动画时长受系统动画缩放影响，0.5x/关闭动画的设备上无法保证滑动体验                                                                         |
| 切换动画 | 自定义 JS 时间线分页容器，保留 `TabBar`                                                                  | **采用**：`Animated.timing` 由 JS 帧时钟驱动，不受 Android 动画缩放影响；同时保留左右滑动手势，并复用库的指示线/标签颜色动画（依赖 `position`） |
| 卡片布局 | 保留 `Link asChild` + `Pressable` 函数样式                                                               | 放弃：Slot 会破坏函数样式，层叠方式不变时无法生效                                                                                               |
| 卡片布局 | 外层 `Link asChild` 包裹无样式 `Pressable`，布局样式放内层 `View`，按压态用 `Pressable` 的 children 函数 | **采用**：改动最小，保留 Link 的导航与按压反馈，卡片横向布局恢复                                                                                |

## 5. 改动清单

### 5.1 新增 `src/components/shared/AnimatedTabView.tsx`

替代 `TabView` 的轻量分页容器，对外接口与 `TabView` 关键用法保持一致（`navigationState` / `onIndexChange` / `renderScene` / `renderTabBar`）：

- **横向位移**：`scrollX`（`Animated.Value`）驱动横向条带 `transform: translateX`；`position` 由 `scrollX.interpolate` 得到 0~n-1 的页面进度，传给 `TabBar` 以驱动指示线与标签颜色过渡。
- **点击切换**：`jumpTo(key)` → 记录 `targetIndexRef` → `markLoaded` 标记区间页面 → `onIndexChange` → `Animated.timing` 滑动（`Easing.out(Easing.cubic)`，时长 `240 + |distance| * 80`ms，上限 480ms，相邻页约 320ms）。
- **左右滑动**：`PanResponder` 仅在水平位移占优且超过 `DEAD_ZONE(12)` 时接管；拖动中 `scrollX.setValue` 跟手并做边界限幅，松手按速度/位移阈值决定目标页并回弹，同时回报 `onIndexChange`。垂直滚动仍由内部 `FlatList` 处理。
- **懒挂载**：`loaded` 集合记录已挂载页面索引，避免一次性请求所有分类；初始挂载当前页，`index` 变化时预加载相邻页，点击跨多页时把途经页面一并标记挂载，滑动过程中不会出现空白页。
- **边界处理**：
  - 外部直接修改 `index`（非点击/滑动触发）时立即定位，不播动画；
  - 屏幕宽度变化时停止动画并对齐到目标页；
  - 动画中途再次点击/拖动：先 `stopAnimation` 取当前值，再从当前位置继续动画；
  - 单 Tab 时禁用滑动判断。

### 5.2 修改 `src/app/(tabs)/videos.tsx`

- `TabView` 替换为 `AnimatedTabView`，`lazy` / `renderLazyPlaceholder` / `initialLayout` 不再需要（由 `AnimatedTabView` 内部处理）；
- `renderScene` 外包一层 `flex: 1` 且白底的 `View`，保证切换过程中页面底色一致；
- `TabBar` 增加 `tabStyle={{ width: 96, paddingHorizontal: 0, paddingVertical: 12 }}`；
- 分类加载的加载态 / 错误态 / 空数据态逻辑保持不变。

### 5.3 修改 `src/components/videos/VideoList.tsx`

- `CourseItem` 中 `Pressable` 改为无 `style` + children 函数：
  - 布局样式 `styles.item`（`flexDirection: 'row'`、`padding: 12`、`gap: 12`）与按压态 `styles.itemPressed` 放到内层 `View`；
  - 列表数据、`keyExtractor`、`onEndReached` 等逻辑未改动。

## 6. 验证过程与结果

1. **类型校验**：`npx tsc --noEmit`，改动文件 0 报错（仅剩 `demo/` 下 3 条历史报错，未动）。
2. **模拟器实测**（保持模拟器系统动画缩放为 0.5x 不变）：
   - TabBar 每项 192px（96dp），一屏可见约 4.7 个分类，指示线宽度与 Tab 一致（192px）；
   - 点击「后端开发」「数据库」「公共」后立即截图，均截到**滑动中间帧**：旧页左移、新页右移进入、指示线同步滑动；稍后截图落位正确、数据加载正确；
   - 跨多页点击（如 数据库 → 公共）时途经页面也有内容/空态，不会白屏；
   - 左右滑动切换：跟手且松手吸附到目标页，TabBar 选中项自动居中；
   - 快速连续点击、动画中途反向点击：最终落位与内容正确，无报错；
   - 点击课程卡片仍可正常跳转 `/courses/[id]`，卡片恢复横向布局（图片左、信息右、带内边距）；
   - `adb logcat` 中 `ReactNativeJS` 无新增 ERROR/WARN。
3. **清理**：排查期间在 `.expo/` 下生成的临时截图已全部删除，未改动模拟器系统设置。

## 7. 复盘要点与后续可改进项

- **经验 1**：`react-native-tab-view` 开启 `scrollEnabled` 时默认 Tab 宽度为屏宽 2/5，自定义宽度应通过 `tabStyle.width` 数值指定，避免 `'auto'` 在原生端的已知问题。
- **经验 2**：Android 上原生 pager（`react-native-pager-view` Compose 实现）的切页动画时长受系统动画缩放影响；遇到「点击切换没有动画/过快」时，先区分是代码未触发动画还是系统缩放导致，可用调整模拟器 `animator_duration_scale` 做对照实验。
- **经验 3**：`expo-router` 的 `Link asChild` 内部使用 `Slot` 合并 props，不能给直接子元素传函数形式的 `style`，否则样式会被展开成空对象；需要按压态时可用 `Pressable` 的 children 函数或在子元素内部处理。
- **经验 4**：替换库的分页实现时，复用其 `TabBar` 的关键是提供与页面进度连续的 `position`（而非只依赖 `navigationState.index`），指示线与文字颜色即可自动保持同步。
- **后续可优化点**：
  - 当前 `Animated.timing` 为 `useNativeDriver: false`，动画在 JS 线程执行；如果后续页面内容更重出现掉帧，可迁移到 `react-native-reanimated`（`useSharedValue` + `withTiming`）在 UI 线程执行；
  - 滑动速度阈值（`0.35`）、触发距离（`w / 4`）、点击动画时长系数可按真机体感微调；
  - 若后续增加更多分类/搜索等入口，可考虑把 `AnimatedTabView` 的懒挂载策略（相邻预加载）做成可配置项。
