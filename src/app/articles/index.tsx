import NoData from '@/components/shared/NoData'
import useFetchData from '@/hooks/useFetchData'
import type { Article } from '@/types'
import { Image } from 'expo-image'
import { Link } from 'expo-router'
import { useEffect, useRef, useState } from 'react'
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'

const LIMIT = 15

export default function Index() {
  const [page, setPage] = useState(1)
  const [renderData, setRenderData] = useState<Article[]>([])
  const [hasMore, setHasMore] = useState(true)
  const lockedRef = useRef(false)
  const [refreshing, setRefreshing] = useState(false)

  const { data, loading, reload } = useFetchData('/articles', {
    page,
    limit: LIMIT,
  })

  const onEndReached = () => {
    if (loading || lockedRef.current || !hasMore) return
    lockedRef.current = true
    setPage((prePage) => prePage + 1)
  }
  const onRefresh = () => {
    if (refreshing) return
    setRefreshing(true)
    setPage(1) // 已是 1 时不触发请求，靠下面的 reload 兜底
    setHasMore(true)
    lockedRef.current = false // 重置触底锁
    reload()
  }
  // 请求结束（成功或失败）都关掉下拉动画，不再依赖 data 是否变化
  useEffect(() => {
    if (!loading) setRefreshing(false)
  }, [loading])

  useEffect(() => {
    setRefreshing(false)
    if (!data) return
    const articles = data.articles ?? []

    setRenderData((prev) => {
      const seen = new Set(prev.map((item) => item.id))
      return [...prev, ...articles.filter((item) => !seen.has(item.id))]
    })
    setHasMore(articles.length === LIMIT)
    lockedRef.current = false
  }, [data])

  const renderItem = ({ item, index }: { item: Article; index: number }) => {
    const Logo = require('@/assets/favicon-48.png')
    return (
      <Link asChild href={{ pathname: '/articles/[id]', params: { id: item.id } }}>
        <Pressable>
          <View style={styles.container}>
            <Image style={styles.avatar} source={Logo}></Image>
            <View style={styles.textWrapper}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.time}>{item.updatedAt}</Text>
            </View>
          </View>
        </Pressable>
      </Link>
    )
  }
  return (
    <FlatList
      style={styles.flatlist}
      contentContainerStyle={styles.listContent}
      data={renderData}
      renderItem={renderItem}
      keyExtractor={(item) => String(item.id)}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.1}
      ListEmptyComponent={() => <NoData tips="没有新的通知" />}
      onRefresh={onRefresh}
      refreshing={refreshing}
    ></FlatList>
  )
}

const styles = StyleSheet.create({
  flatlist: {
    backgroundColor: '#fff',
  },
  listContent: {
    flexGrow: 1, // 内容不足一屏时，内容容器也撑满可视区，NoData 的 flex:1 才有空间可居中
  },
  container: {
    flexDirection: 'row',
    padding: 10,
  },
  avatar: {
    width: 30,
    height: 30,
  },
  textWrapper: {
    flex: 1, // 占满图片右侧剩余宽度
  },
  title: {
    fontWeight: '500',
    marginLeft: 15,
  },
  time: {
    fontWeight: 300,
    color: 'gray',
    textAlign: 'right',
    marginTop: 10,
  },
  separator: { height: 1, backgroundColor: '#eee' },
})
