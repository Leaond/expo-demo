import type { QueryParams } from '@/utils/request'
import { get } from '@/utils/request'
import { useCallback, useEffect, useReducer, useState } from 'react'

// 定义state：data 是接口返回体中的 data 字段，请求成功前为 null
interface FetchState<TData> {
  data: TData | null
  loading: boolean
  error: boolean
}

const initialState: FetchState<never> = {
  data: null,
  loading: true,
  error: false,
}

// 定义action
const FETCH_SUCCESS = 'FETCH_SUCCESS'
const FETCH_ERROR = 'FETCH_ERROR'
const SET_DATA = 'SET_DATA'
const RELOAD_START = 'RELOAD_START'

type FetchAction<TData> =
  | { type: typeof FETCH_SUCCESS; payload: TData }
  | { type: typeof FETCH_ERROR }
  | { type: typeof SET_DATA; payload: TData }
  | { type: typeof RELOAD_START }

// 定义reducer函数：泛型函数，调用处再收敛成具体的 TData 类型
const reducer = <TData>(
  state: FetchState<TData>,
  action: FetchAction<TData>,
): FetchState<TData> => {
  switch (action.type) {
    case FETCH_SUCCESS:
      return {
        ...state,
        loading: false,
        error: false,
        data: action.payload,
      }
    case FETCH_ERROR:
      // 保留上一次的数据，避免错误态把 data 覆盖成 undefined
      return {
        ...state,
        loading: false,
        error: true,
      }
    case SET_DATA:
      return {
        ...state,
        data: action.payload,
      }
    case RELOAD_START:
      return {
        ...state,
        loading: true,
        error: false,
      }
    default:
      return state
  }
}

/**
 * 请求接口并把返回体的 data 字段作为 state.data
 *
 * @example
 * const { data, loading, error } = useReducerFetchData<CourseListResponse>("/search", { q });
 * // data 的类型是 CourseListResponse["data"] | null
 */
const useReducerFetchData = <TResponse extends { data: unknown }>(
  url: string,
  params?: QueryParams,
) => {
  type TData = TResponse['data']

  const [refreshing, setRefreshing] = useState(false)

  const [state, dispatch] = useReducer(
    reducer as (state: FetchState<TData>, action: FetchAction<TData>) => FetchState<TData>,
    initialState as FetchState<TData>,
  )

  // params 是对象字面量，用序列化后的值做依赖，避免每次渲染都重复请求
  const paramsKey = JSON.stringify(params ?? {})

  const fetchData = useCallback(async () => {
    try {
      const response = await get<TResponse>(url, params)
      dispatch({ type: FETCH_SUCCESS, payload: response.data })
    } catch (err) {
      console.warn('useReducerFetchData failed:', err)
      dispatch({ type: FETCH_ERROR })
    }
  }, [url, paramsKey])

  const onReload = useCallback(() => {
    dispatch({ type: RELOAD_START })
    void fetchData()
  }, [fetchData])

  const onRefresh = async () => {
    setRefreshing(true)
    await fetchData()
    setRefreshing(false)
  }

  const setData = useCallback((data: TData) => {
    dispatch({ type: SET_DATA, payload: data })
  }, [])

  useEffect(() => {
    void fetchData()
  }, [fetchData])

  return {
    ...state,
    setData,
    onReload,
    refreshing,
    onRefresh,
  }
}

export default useReducerFetchData
