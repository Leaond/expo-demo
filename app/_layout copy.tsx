// 布局文件，命名固定，创建后，所有的页面都会被stack管理，新页面会从右侧推入，返回，左侧页面会出来
import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerTitleAlign: "center",
        animation: "slide_from_right",
        headerStyle: {
          backgroundColor: "#e29447",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen name="index" options={{ title: "首页" }}></Stack.Screen>
      <Stack.Screen name="detail" options={{ title: "详情" }}></Stack.Screen>
      <Stack.Screen
        name="courses/[id]"
        options={{ title: "课程详情" }}
      ></Stack.Screen>
    </Stack>
  );
}
