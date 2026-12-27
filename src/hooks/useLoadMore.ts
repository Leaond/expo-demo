import type { QueryParams } from '@/utils/request'
import { get } from '@/utils/request'
import { useCallback, useEffect, useRef, useState } from 'react'

export interface Pagination {
  page: number
  limit: number
  total: number
}

interface ListResponse<T, K extends string> {
  data: { pagination?: Pagination } & Record<K, T[]>
}

export interface UseLoadMoreOptions<K extends string> {
  url: string
  key: K
  limit: number
  /** 额外查询参数（如分类 id），会与 page / limit 一起传给接口 */
  params?: QueryParams
}

export interface UseLoadMoreResult<T> {
  data: T[]
  loading: boolean
  refreshing: boolean
  loadingMore: boolean
  error: string | null
  loadMoreError: string | null
  hasMore: boolean
  reload: () => void
  refresh: () => void
  onEndReached: () => void
}

function getErrorMessage(err: unknown, fallback: string): string {
  return err instanceof Error && err.message ? err.message : fallback
}

// 优先按接口返回的分页信息判断是否还有下一页，缺失时退回「本页条数是否等于 limit」的启发式
function resolveHasMore(listLength: number, limit: number, pagination?: Pagination): boolean {
  if (
    pagination &&
    Number.isFinite(pagination.page) &&
    Number.isFinite(pagination.limit) &&
    Number.isFinite(pagination.total) &&
    pagination.page > 0 &&
    pagination.limit > 0
  ) {
    return pagination.page * pagination.limit < pagination.total
  }
  return listLength === limit
}

/**
 * 分页列表数据管理：首屏加载、下拉刷新、触底加载更多。
 * 同一时刻只保留一个在途请求，新请求会中止旧请求，避免过期响应覆盖新数据。
 */
export default function useLoadMore<T extends { id: number }, K extends string = string>({
  url,
  key,
  limit,
  params,
}: UseLoadMoreOptions<K>): UseLoadMoreResult<T> {
  const [data, setData] = useState<T[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loadMoreError, setLoadMoreError] = useState<string | null>(null)
  const [hasMore, setHasMore] = useState(true)

  const pageRef = useRef(1)
  const lockedRef = useRef(false)
  const controllerRef = useRef<AbortController | null>(null)

  // params 通常是对象字面量，用序列化后的值做依赖，避免每次渲染都重复请求
  const queryParams = params ?? {}
  const paramsKey = JSON.stringify(queryParams)
  const paramsKeyRef = useRef(paramsKey)

  const loadFirstPage = useCallback(
    async (isRefresh: boolean) => {
      controllerRef.current?.abort()
      const controller = new AbortController()
      controllerRef.current = controller
      lockedRef.current = true
      setLoadingMore(false)
      setError(null)
      setLoadMoreError(null)
      if (isRefresh) setRefreshing(true)
      else setLoading(true)

      try {
        const { data: resData } = await get<ListResponse<T, K>>(
          url,
          { ...queryParams, page: 1, limit },
          { signal: controller.signal },
        )
        const list = resData[key] ?? []
        setData(list)
        pageRef.current = 1
        setHasMore(resolveHasMore(list.length, limit, resData.pagination))
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(getErrorMessage(err, '请求失败'))
        }
      } finally {
        if (controllerRef.current === controller) {
          controllerRef.current = null
          lockedRef.current = false
          setLoading(false)
          setRefreshing(false)
        }
      }
    },
    [url, key, limit, paramsKey],
  )

  useEffect(() => {
    // 查询参数变化时清空上一个参数的列表，避免旧数据残留
    if (paramsKeyRef.current !== paramsKey) {
      paramsKeyRef.current = paramsKey
      setData([])
      pageRef.current = 1
      setHasMore(true)
    }
    void loadFirstPage(false)
    return () => {
      controllerRef.current?.abort()
      controllerRef.current = null
      lockedRef.current = false
    }
  }, [loadFirstPage, paramsKey])

  const refresh = useCallback(() => {
    if (refreshing) return
    void loadFirstPage(true)
  }, [refreshing, loadFirstPage])

  const reload = useCallback(() => {
    void loadFirstPage(false)
  }, [loadFirstPage])

  const loadMore = useCallback(async () => {
    if (lockedRef.current || !hasMore) return
    lockedRef.current = true
    setLoadingMore(true)
    setLoadMoreError(null)

    const nextPage = pageRef.current + 1
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller

    try {
      const { data: resData } = await get<ListResponse<T, K>>(
        url,
        { ...queryParams, page: nextPage, limit },
        { signal: controller.signal },
      )
      const list = resData[key] ?? []

      setData((prev) => {
        const seen = new Set(prev.map((item) => item.id))
        const next = list.filter((item) => {
          if (seen.has(item.id)) return false
          seen.add(item.id)
          return true
        })
        return [...prev, ...next]
      })
      pageRef.current = nextPage
      setHasMore(resolveHasMore(list.length, limit, resData.pagination))
    } catch (err) {
      if (!controller.signal.aborted) {
        setLoadMoreError(getErrorMessage(err, '加载更多失败'))
      }
    } finally {
      if (controllerRef.current === controller) {
        controllerRef.current = null
        lockedRef.current = false
        setLoadingMore(false)
      }
    }
  }, [url, key, limit, paramsKey, hasMore])

  const onEndReached = useCallback(() => {
    void loadMore()
  }, [loadMore])

  return {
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
  }
}
