// 动态路由文件
import useFetchData from '@/hooks/useFetchData'
import type { CourseDetailResponse } from '@/types/index'
import { useLocalSearchParams } from 'expo-router'
import { FlatList, StyleSheet } from 'react-native'

import CourseDetail from '@/components/courses/CourseDetail'
import CourseItem from '@/components/courses/CourseItem'
import IntroduceInfo from '@/components/courses/IntroduceInfo'
import Loading from '@/components/shared/Loading'
import NetworkError from '@/components/shared/NetworkError'

export default function Course() {
  const { id } = useLocalSearchParams()
  const url = `/courses/${id}`
  const { data, loading, error, refreshing, onReload, onRefresh } =
    useFetchData<CourseDetailResponse>(url)

  const chapters = data?.chapters ?? []

  if (loading) {
    return <Loading />
  }

  if (error || !data) {
    return <NetworkError onReload={onReload} />
  }

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.contentContainerStyle}
      data={chapters}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <CourseItem item={item} />}
      ListHeaderComponent={() => <IntroduceInfo course={data.course} />}
      ListFooterComponent={() => <CourseDetail course={data.course} />}
      refreshing={refreshing}
      onRefresh={onRefresh}
    />
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#4f9df7',
  },
  info: {
    marginTop: 20,
  },
  contentContainerStyle: {
    flexGrow: 1,
  },
})
