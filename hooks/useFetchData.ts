import { useEffect, useState } from "react";
import type { Course, CourseListResponse } from "../types";
import { get } from "../utils/request";

const useFetchData = (url: string, params: {} = {}) => {
  const [data, setData] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchData = async () => {
    try {
      const { data } = await get<CourseListResponse>("/search", params);
      setData(data.courses);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const onReload = async () => {
    setLoading(true);
    setError(false);
    await fetchData();
  };

  useEffect(() => {
    fetchData();
  }, [url, JSON.stringify(params)]);

  return {
    data,
    loading,
    error,
    setData,
    onReload,
  };
};
export default useFetchData;
