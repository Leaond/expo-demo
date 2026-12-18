// 布局文件，命名固定，创建后，所有的页面都会被stack管理，新页面会从右侧推入，返回，左侧页面会出来
import { Stack } from 'expo-router'
import { StyleSheet } from 'react-native'

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        title: '', //如果没有设置标题，则默认中间标题为空
        headerTitleAlign: 'center', //安卓标题居中
        animation: 'slide_from_right', //安卓使用左右切屏
        headerTintColor: '#1f99b0', //导航栏中文字、按钮、图标的颜色
        //标题组件的样式
        headerTitleStyle: {
          fontWeight: '400',
          color: '#2A2929',
          fontSize: 16,
        },
        headerBackButtonDisplayMode: 'minimal', //设置返回按钮只显示箭头，不显示文字
      }}
    >
      {/* tabs */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      {/* cards */}
      <Stack.Screen name="articles/index" options={{ title: '通知' }} />
      <Stack.Screen name="articles/[id]" options={{ title: '通知详情' }} />
      <Stack.Screen name="settings/index" options={{ title: '设置' }} />
      <Stack.Screen name="courses/[id]" options={{ title: '课程详情' }} />
      <Stack.Screen name="search/index" options={{ title: '搜索' }} />
      {/* modal */}
      <Stack.Screen
        name="teachers/[id]"
        options={{
          presentation: 'modal',
          title: '老师详情页',
          animation: 'slide_from_bottom',
        }}
      />
    </Stack>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 48,
    height: 48,
  },
})
