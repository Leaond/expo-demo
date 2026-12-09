import useReducerFetchData from '@/hooks/useReducerFetchData'
import type { Course, HomeResponse } from '@/types'
import { Image } from 'expo-image'
import { Link } from 'expo-router'
import { FlatList, ScrollView, StyleSheet, Text, TouchableNativeFeedback, View } from 'react-native'

// 接口返回的图片地址是 http://localhost:3000/...，在模拟器 / 真机里 localhost 指向设备自身，
// 需要换成宿主机的局域网 IP（host 取自 EXPO_PUBLIC_API_URL，图片服务端口 3000 保持不变）
const API_HOST = process.env.EXPO_PUBLIC_API_URL?.trim().match(/^https?:\/\/([^/:]+)/)?.[1]
const resolveImageUrl = (url: string) =>
  API_HOST ? url.replace(/^(https?:\/\/)(localhost|127\.0\.0\.1)/, `$1${API_HOST}`) : url

export default function Index() {
  // hook 返回的是 { data, loading, error, ... }，接口返回体的 data 字段在 data 属性上
  const { data } = useReducerFetchData<HomeResponse>('/')
  const recommendedCourses = data?.recommendedCourses ?? []

  const renderItem = ({ item, index }: { item: Course; index: number }) => (
    <Link asChild href={{ pathname: '/courses/[id]', params: { id: String(item.id) } }}>
      <TouchableNativeFeedback>
        <View
          style={[
            styles.course,
            index === 0 ? styles.first : null,
            index === recommendedCourses.length - 1 ? styles.last : null,
          ]}
        >
          <Image
            source={{ uri: resolveImageUrl(item.image) }}
            style={styles.image}
            contentFit="cover"
          ></Image>
          <View style={styles.content}>
            <Text style={styles.name} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.category}>{item.category.name}</Text>
            <View style={styles.userWrapper}>
              <Image
                source={{ uri: resolveImageUrl(item.user.avatar) }}
                style={styles.avatar}
                contentFit="cover"
              ></Image>
              <View style={styles.userInfo}>
                <Text style={styles.nickname}>{item.user.nickname}</Text>
                <Text style={styles.company} numberOfLines={2}>
                  {item.user.company}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </TouchableNativeFeedback>
    </Link>
  )

  return (
    <ScrollView style={styles.container}>
      <View style={styles.recommend}>
        <FlatList
          data={recommendedCourses}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
        ></FlatList>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  recommend: {
    marginTop: 10,
  },
  // 横向卡片：固定宽度 + 右侧间距，首尾再用 first / last 补上左右边距
  course: {
    width: 300,
    marginRight: 10,
  },
  first: {
    marginLeft: 10,
  },
  last: {
    marginRight: 10,
  },
  image: {
    width: '100%',
    height: 160,
    borderRadius: 10,
    backgroundColor: '#f2f2f2',
  },
  content: {
    padding: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
  category: {
    marginTop: 6,
    fontSize: 12,
    color: '#777',
  },
  userWrapper: {
    marginTop: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f2f2f2',
  },
  userInfo: {
    marginLeft: 10,
    flex: 1,
  },
  nickname: {
    fontSize: 11,
  },
  company: {
    width: 100,
    marginTop: 2,
    fontSize: 10,
    color: '#777',
  },
})
