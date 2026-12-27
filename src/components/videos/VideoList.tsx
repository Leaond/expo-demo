import ListFooter from '@/components/shared/ListFooter'
import { Loading } from '@/components/shared/Loading'
import { NetworkError } from '@/components/shared/NetworkError'
import NoData from '@/components/shared/NoData'
import useLoadMore from '@/hooks/useLoadMore'
import type { Course } from '@/types'
import { Image } from 'expo-image'
import { Link } from 'expo-router'
import { memo, useMemo } from 'react'
import type { ListRenderItem } from 'react-native'
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'

const LIMIT = 10
// 接口返回的图片地址是 http://localhost:3000/...，在模拟器 / 真机里 localhost 指向设备自身，
// 需要换成宿主机的局域网 IP（host 取自 EXPO_PUBLIC_API_URL，图片服务端口 3000 保持不变）
const API_HOST = process.env.EXPO_PUBLIC_API_URL?.trim().match(/^https?:\/\/([^/:]+)/)?.[1]
const resolveImageUrl = (url: string) =>
  API_HOST ? url.replace(/^(https?:\/\/)(localhost|127\.0\.0\.1)/, `$1${API_HOST}`) : url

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

const CourseItem = memo(function CourseItem({ course }: { course: Course }) {
  return (
    <Link asChild href={{ pathname: '/courses/[id]', params: { id: String(course.id) } }}>
      {/* Link asChild 的 Slot 会把子元素函数形式的 style 展开成空对象，卡片布局样式放到内层 View 上 */}
      <Pressable>
        {({ pressed }) => (
          <View style={[styles.item, pressed ? styles.itemPressed : undefined]}>
            <Image
              source={{ uri: resolveImageUrl(course.image) }}
              style={styles.image}
              contentFit="cover"
            />
            <View style={styles.info}>
              <Text style={styles.name} numberOfLines={2}>
                {course.name}
              </Text>
              <View style={styles.meta}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>全{course.chaptersCount}回</Text>
                </View>
                <Text style={styles.category} numberOfLines={1}>
                  {course.category.name}
                </Text>
              </View>
              <Text style={styles.teacher} numberOfLines={1}>
                {course.user.nickname} · {course.user.company}
              </Text>
            </View>
          </View>
        )}
      </Pressable>
    </Link>
  )
})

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
  item: {
    flexDirection: 'row',
    padding: 12,
    gap: 12,
  },
  itemPressed: {
    opacity: 0.6,
  },
  image: {
    width: 130,
    height: 80,
    borderRadius: 6,
    backgroundColor: '#f2f2f2',
  },
  info: {
    flex: 1,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: '#222',
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    backgroundColor: '#1f99b0',
    borderRadius: 3,
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  badgeText: {
    fontSize: 10,
    color: '#fff',
  },
  category: {
    flex: 1,
    fontSize: 12,
    color: '#777',
  },
  teacher: {
    fontSize: 12,
    color: '#999',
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
