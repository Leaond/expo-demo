import type { QueryParams } from '@/utils/request'
import { get } from '@/utils/request'
import { useCallback, useEffect, useState } from 'react'

/**
 * 通用单接口数据请求：首屏加载、错误重试、下拉刷新。
 * 通过泛型 TResponse 传入接口返回体（形如 { data: ... }），返回的 data 为 TResponse['data']，请求成功前为 null。
 *
 * @example
 * const { data, loading, refreshing, error, onReload, onRefresh } =
 *   useFetchData<CourseDetailResponse>(`/courses/${id}`)
 */
const useFetchData = <TResponse extends { data: unknown }>(url: string, params?: QueryParams) => {
  type TData = TResponse['data']

  const [data, setData] = useState<TData | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState(false)

  // params 通常是对象字面量，用序列化后的值做依赖，避免每次渲染都重复请求
  const queryParams = params ?? {}
  const paramsKey = JSON.stringify(queryParams)

  const fetchData = useCallback(async () => {
    try {
      const response = await get<TResponse>(url, queryParams)
      setError(false)
      console.log('response.data→→→→→→→→→→→→→→', response.data)
      setData(response.data)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [url, paramsKey])

  const onReload = useCallback(() => {
    setLoading(true)
    void fetchData()
  }, [fetchData])

  const onRefresh = useCallback(async () => {
    setRefreshing(true)
    await fetchData()
    setRefreshing(false)
  }, [fetchData])

  useEffect(() => {
    void fetchData()
  }, [fetchData])

  return {
    data,
    loading,
    refreshing,
    error,
    onReload,
    onRefresh,
  }
}
export default useFetchData
