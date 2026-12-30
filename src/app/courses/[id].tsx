// 动态路由文件
import useFetchData from '@/hooks/useFetchData'
import type { ChaptersResponse, CourseDetailResponse } from '@/types/index'
import { Image } from 'expo-image'
import { useLocalSearchParams } from 'expo-router'
import { FlatList, StyleSheet, Text, View } from 'react-native'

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

  const FooterComponent = () => {
    return (
      <View>
        <Text>课程概要</Text>
      </View>
    )
  }
  const RenderItem = ({ item }: { item: ChaptersResponse }) => {
    return (
      <View>
        <View>
          <Text>{item.title}</Text>
          <Text>{item.createdAt}</Text>
        </View>
        <View>
          <Image></Image>
          <Text>第{item.rank}章</Text>
        </View>
      </View>
    )
  }

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.contentContainerStyle}
      data={chapters}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <RenderItem item={item} />}
      ListHeaderComponent={() => <IntroduceInfo course={data.course} />}
      ListFooterComponent={() => <FooterComponent />}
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
