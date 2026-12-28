import { get } from '@/utils/request'
import { useEffect, useState } from 'react'
import type { ArticleListResponse } from '../types'

const useFetchData = (url: string, params: {} = {}) => {
  const [data, setData] = useState<ArticleListResponse['data'] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [reloadTick, setReloadTick] = useState(0)
  const reload = () => setReloadTick((tick) => tick + 1)

  const fetchData = async () => {
    setLoading(true) // 每次请求开始都置 true（翻页/刷新都算）
    setError(false)
    try {
      const { data } = await get<ArticleListResponse>(url, params)
      console.log('→→→→→→→→→→→→→→', data)
      setData(data)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  const onReload = async () => {
    setLoading(true)
    setError(false)
    await fetchData()
  }

  useEffect(() => {
    fetchData()
  }, [url, JSON.stringify(params), reloadTick])

  return {
    data,
    loading,
    error,
    setData,
    onReload,
    reload,
  }
}
export default useFetchData
