import { SimpleLineIcons } from '@expo/vector-icons'
import { Image } from 'expo-image'
import { Link, Tabs } from 'expo-router'
import { NativeTabs } from 'expo-router/native-tabs'
import { Platform, StyleSheet, TouchableOpacity } from 'react-native'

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
  if (Platform.OS == 'ios') {
    return (
      <NativeTabs tintColor="#1f99b0" disableTransparentOnScrollEdge>
        <NativeTabs.Trigger name="index">
          <NativeTabs.Trigger.Label>发现</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={{ default: 'play.house', selected: 'play.house.fill' }} />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="videos">
          <NativeTabs.Trigger.Label>视频课程</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={{ default: 'video', selected: 'video.fill' }} />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="users">
          <NativeTabs.Trigger.Label>我的</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={{ default: 'person', selected: 'person.fill' }} />
        </NativeTabs.Trigger>
      </NativeTabs>
    )
  }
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
            ,
            <HeaderButton name="options" href="/settings" style={styles.headerRight}></HeaderButton>
            ,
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
          title: '视频',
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
