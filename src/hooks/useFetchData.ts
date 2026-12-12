import { get } from '@/utils/request'
import { useEffect, useState } from 'react'
import type { ArticleListResponse } from '../types'

const useFetchData = (url: string, params: {} = {}) => {
  const [data, setData] = useState<ArticleListResponse['data'] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const fetchData = async () => {
    try {
      const { data } = await get<ArticleListResponse>(url, params)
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
  }, [url, JSON.stringify(params)])

  return {
    data,
    loading,
    error,
    setData,
    onReload,
  }
}
export default useFetchData
