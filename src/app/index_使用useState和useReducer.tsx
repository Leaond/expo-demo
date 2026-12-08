import { Loading } from "@/components/shared/Loading";
import { NetworkError } from "@/components/shared/NetworkError";
import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
// import useFetchData from "../../hooks/useFetchData";
import useReducerFetchData from "../../hooks/useReducerFetchData";
import type { CourseListResponse } from "../../types";

export default function Index() {
  const [inputvalue, setInputValue] = useState("");
  const { data, onReload, loading, error } =
    useReducerFetchData<CourseListResponse>("/search", {
      q: inputvalue,
    });

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <NetworkError title="" onReload={onReload} />;
  }
  return (
    <View style={styles.container}>
      <Text>你搜索的关键字是：{inputvalue}</Text>
      <TextInput
        value={inputvalue}
        onChangeText={(value) => setInputValue(value)}
        style={styles.input}
      />
      {data?.courses.map((item) => (
        <Text key={item.name}>{item.name}</Text>
      ))}
      <Text>测试数据1</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    height: 30,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
