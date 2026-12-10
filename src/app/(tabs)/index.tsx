import Courses from '@/components/(tabs)/index/Courses'
import Slides from '@/components/(tabs)/index/Slides'
import useReducerFetchData from '@/hooks/useReducerFetchData'
import type { HomeResponse } from '@/types'
import { RefreshControl, ScrollView, StyleSheet } from 'react-native'

// 接口返回的图片地址是 http://localhost:3000/...，在模拟器 / 真机里 localhost 指向设备自身，
// 需要换成宿主机的局域网 IP（host 取自 EXPO_PUBLIC_API_URL，图片服务端口 3000 保持不变）
const API_HOST = process.env.EXPO_PUBLIC_API_URL?.trim().match(/^https?:\/\/([^/:]+)/)?.[1]
const resolveImageUrl = (url: string) =>
  API_HOST ? url.replace(/^(https?:\/\/)(localhost|127\.0\.0\.1)/, `$1${API_HOST}`) : url

export default function Index() {
  // hook 返回的是 { data, loading, error, ... }，接口返回体的 data 字段在 data 属性上
  const { data, refreshing, onRefresh } = useReducerFetchData<HomeResponse>('/')
  const recommendedCourses = data?.recommendedCourses ?? []
  const likesCourses = data?.likesCourses ?? []
  const introductoryCourses = data?.introductoryCourses ?? []

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh}></RefreshControl>
      }
    >
      <Slides courses={recommendedCourses}></Slides>
      <Courses courses={likesCourses} title="人气课程视频"></Courses>
      <Courses courses={introductoryCourses} title="入门课程视频"></Courses>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
})
