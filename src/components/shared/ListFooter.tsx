import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native'

export interface ListFooterProps {
  /** 列表当前条数，空列表时不显示「没有更多了」和刷新失败提示 */
  count: number
  hasMore: boolean
  loadingMore: boolean
  loadMoreError?: string | null
  refreshError?: string | null
  onRetryLoadMore?: () => void
  onRetryRefresh?: () => void
  loadingText?: string
  noMoreText?: string
}

/** 分页列表底部状态提示：加载中 / 加载失败重试 / 没有更多了 */
export default function ListFooter({
  count,
  hasMore,
  loadingMore,
  loadMoreError,
  refreshError,
  onRetryLoadMore,
  onRetryRefresh,
  loadingText = '加载中...',
  noMoreText = '没有更多了',
}: ListFooterProps) {
  if (loadingMore) {
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color="#999" />
        <Text style={styles.text}>{loadingText}</Text>
      </View>
    )
  }
  if (loadMoreError && onRetryLoadMore) {
    return (
      <Pressable style={styles.footer} onPress={onRetryLoadMore}>
        <Text style={styles.text}>{loadMoreError}，点击重试</Text>
      </Pressable>
    )
  }
  if (refreshError && count > 0 && onRetryRefresh) {
    return (
      <Pressable style={styles.footer} onPress={onRetryRefresh}>
        <Text style={styles.text}>{refreshError}，点击重试</Text>
      </Pressable>
    )
  }
  if (count > 0 && !hasMore) {
    return (
      <View style={styles.footer}>
        <Text style={styles.text}>{noMoreText}</Text>
      </View>
    )
  }
  return null
}

const styles = StyleSheet.create({
  footer: {
    paddingVertical: 16,
    alignItems: 'center',
    gap: 6,
  },
  text: {
    color: '#999',
    fontSize: 13,
  },
})
