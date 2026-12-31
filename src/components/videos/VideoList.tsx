import ListFooter from '@/components/shared/ListFooter'
import Loading from '@/components/shared/Loading'
import NetworkError from '@/components/shared/NetworkError'
import NoData from '@/components/shared/NoData'
import useLoadMore from '@/hooks/useLoadMore'
import type { Course } from '@/types'
import { useMemo } from 'react'
import type { ListRenderItem } from 'react-native'
import { FlatList, StyleSheet, View } from 'react-native'
import CourseItem from '../courses/CourseItem'

const LIMIT = 10

export default function VideoList(props: { categoryId: string }) {
  const { categoryId } = props
  const params = useMemo(() => ({ id: categoryId }), [categoryId])
  const {
    data,
    loading,
    refreshing,
    loadingMore,
    error,
    loadMoreError,
    hasMore,
    reload,
    refresh,
    onEndReached,
  } = useLoadMore<Course, 'courses'>({
    url: '/categories/:id',
    key: 'courses',
    limit: LIMIT,
    params,
  })

  return (
    <FlatList
      style={styles.flatlist}
      contentContainerStyle={styles.listContent}
      data={data}
      renderItem={renderCourse}
      keyExtractor={keyExtractor}
      ItemSeparatorComponent={CourseSeparator}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.1}
      ListEmptyComponent={<ListEmpty loading={loading} error={error} onReload={reload} />}
      ListFooterComponent={
        <ListFooter
          count={data.length}
          hasMore={hasMore}
          loadingMore={loadingMore}
          loadMoreError={loadMoreError}
          refreshError={error}
          onRetryLoadMore={onEndReached}
          onRetryRefresh={refresh}
        />
      }
      onRefresh={refresh}
      refreshing={refreshing}
    />
  )
}

const renderCourse: ListRenderItem<Course> = ({ item }) => <CourseItem course={item} />

const keyExtractor = (item: Course) => String(item.id)

function CourseSeparator() {
  return <View style={styles.separator} />
}

function ListEmpty({
  loading,
  error,
  onReload,
}: {
  loading: boolean
  error: string | null
  onReload: () => void
}) {
  if (loading) {
    return (
      <View style={styles.stateWrapper}>
        <Loading />
      </View>
    )
  }
  if (error) {
    return <NetworkError title={error} onReload={onReload} />
  }
  return <NoData tips="暂无课程" />
}

const styles = StyleSheet.create({
  flatlist: {
    backgroundColor: '#fff',
  },
  listContent: {
    flexGrow: 1, // 内容不足一屏时，内容容器也撑满可视区，NoData 的 flex:1 才有空间可居中
  },
  separator: {
    height: 1,
    backgroundColor: '#eee',
    marginLeft: 12,
  },
  stateWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
