import ListFooter from '@/components/shared/ListFooter'
import { Loading } from '@/components/shared/Loading'
import { NetworkError } from '@/components/shared/NetworkError'
import NoData from '@/components/shared/NoData'
import useLoadMore from '@/hooks/useLoadMore'
import type { Article } from '@/types'
import { Image } from 'expo-image'
import { Link } from 'expo-router'
import { memo } from 'react'
import type { ListRenderItem } from 'react-native'
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'

const LIMIT = 15
// 静态资源在模块顶层解析一次，避免每条列表项渲染时重复 require
const logo: number = require('@/assets/favicon-48.png')

export default function Index() {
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
  } = useLoadMore<Article, 'articles'>({
    url: '/articles',
    key: 'articles',
    limit: LIMIT,
  })

  return (
    <FlatList
      style={styles.flatlist}
      contentContainerStyle={styles.listContent}
      data={data}
      renderItem={renderArticle}
      keyExtractor={keyExtractor}
      ItemSeparatorComponent={ArticleSeparator}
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

const ArticleItem = memo(function ArticleItem({ article }: { article: Article }) {
  return (
    <Link asChild href={{ pathname: '/articles/[id]', params: { id: article.id } }}>
      <Pressable style={({ pressed }) => (pressed ? styles.itemPressed : undefined)}>
        <View style={styles.container}>
          <Image style={styles.avatar} source={logo} />
          <View style={styles.textWrapper}>
            <Text style={styles.title}>{article.title}</Text>
            <Text style={styles.time}>{article.updatedAt}</Text>
          </View>
        </View>
      </Pressable>
    </Link>
  )
})

const renderArticle: ListRenderItem<Article> = ({ item }) => <ArticleItem article={item} />

const keyExtractor = (item: Article) => String(item.id)

function ArticleSeparator() {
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
  return <NoData tips="暂无文章" />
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
  itemPressed: {
    opacity: 0.6,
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
    fontWeight: '300',
    color: 'gray',
    textAlign: 'right',
    marginTop: 10,
  },
  separator: { height: 1, backgroundColor: '#eee' },
  stateWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
