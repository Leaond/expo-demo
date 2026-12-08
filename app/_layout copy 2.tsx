// 布局文件，命名固定，创建后，所有的页面都会被stack管理，新页面会从右侧推入，返回，左侧页面会出来
import { Image } from "expo-image";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

function Logo() {
  return (
    <Image
      style={styles.logo}
      contentFit="contain"
      source={require("../assets/favicon-48.png")}
    ></Image>
  );
}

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
      <Stack.Screen
        name="index"
        options={{
          headerTitle: () => <Logo></Logo>,
        }}
      ></Stack.Screen>
      <Stack.Screen name="detail" options={{ title: "详情" }}></Stack.Screen>
      <Stack.Screen
        name="courses/[id]"
        options={{ title: "课程详情" }}
      ></Stack.Screen>
    </Stack>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 48,
    height: 48,
  },
});
