import { SimpleLineIcons } from '@expo/vector-icons'
import { Image } from 'expo-image'
import { Link, Tabs } from 'expo-router'
import { StyleSheet, TouchableOpacity } from 'react-native'

const HeaderButton = (props: any) => {
  const { name, ...rest } = props
  return (
    <Link asChild {...rest}>
      <TouchableOpacity>
        <SimpleLineIcons size={20} color="#1f99b0" name={name}></SimpleLineIcons>
      </TouchableOpacity>
    </Link>
  )
}

function Logo() {
  return (
    <Image
      style={styles.logo}
      contentFit="contain"
      source={require('@/assets/favicon-48.png')}
    ></Image>
  )
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerTitleAlign: 'center',
        headerTitle: () => <Logo></Logo>,
        headerLeft: () => (
          <HeaderButton name="bell" href="/articles" style={styles.headerLeft}></HeaderButton>
        ),
        headerRight: () => (
          <>
            <HeaderButton name="magnifier" href="/search" style={styles.headerRight}></HeaderButton>
            <HeaderButton name="options" href="/settings" style={styles.headerRight}></HeaderButton>
          </>
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: '首页',
          tabBarIcon: () => (
            <SimpleLineIcons size={20} color="#1f99b0" name="home"></SimpleLineIcons>
          ),
        }}
      ></Tabs.Screen>
      <Tabs.Screen
        name="videos"
        options={{
          title: '视频课程',
          tabBarIcon: () => (
            <SimpleLineIcons size={20} color="#1f99b0" name="camrecorder"></SimpleLineIcons>
          ),
        }}
      ></Tabs.Screen>
      <Tabs.Screen
        name="users"
        options={{
          title: '我的',
          tabBarIcon: () => (
            <SimpleLineIcons size={20} color="#1f99b0" name="user"></SimpleLineIcons>
          ),
        }}
      ></Tabs.Screen>
    </Tabs>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerLeft: {
    paddingLeft: 20,
  },
  headerRight: {
    paddingRight: 20,
  },
  logo: {
    width: 48,
    height: 48,
  },
})
