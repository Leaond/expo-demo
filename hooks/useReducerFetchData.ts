import { get } from "@/utils/request";
import { useEffect, useReducer } from "react";
import type { CourseListResponse } from "../types";

const initialState = {
  data: {},
  loading: true,
  error: false,
};

// 定义action
const FETCH_SUCCESS = "FETCH_SUCCESS";
const FETCH_ERROR = "FETCH_ERROR";
const SET_DATA = "SET_DATA";
const RELOAD_START = "RELOAD_START";

// 定义reducer函数
const reducer = (state: any, actions: any) => {
  switch (actions.type) {
    case FETCH_SUCCESS:
      return {
        ...state,
        loading: false,
        error: false,
        data: actions.payload,
      };
    case FETCH_ERROR:
      return {
        ...state,
        loading: false,
        error: true,
        data: actions.payload,
      };
    case SET_DATA:
      return {
        ...state,
        data: actions.payload,
      };
    case RELOAD_START:
      return {
        ...state,
        loading: true,
        error: false,
      };
    default:
      return state;
  }
};

const useReducerFetchData = (url: string, params: any) => {
  // 使用reducer初始化
  const [state, dispatch] = useReducer(reducer, initialState);

  // 请求接口
  const fetchData = async () => {
    try {
      const { data } = await get<CourseListResponse>(url, params);
      dispatch({ type: FETCH_SUCCESS, payload: data });
    } catch {
      dispatch({ type: FETCH_ERROR });
    }
  };

  const onReload = () => {
    dispatch({ type: RELOAD_START });
  };

  const setData = (data: any) => {
    dispatch({ type: SET_DATA, payload: data });
  };

  useEffect(() => {
    fetchData();
  }, [url, JSON.stringify(params)]);

  return {
    ...state,
    setData,
    onReload,
  };
};

export default useReducerFetchData;
