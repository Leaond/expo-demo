import type { Course } from '@/types'
import { Image } from 'expo-image'
import { Link } from 'expo-router'
import { FlatList, StyleSheet, Text, TouchableNativeFeedback, View } from 'react-native'

// 接口返回的图片地址是 http://localhost:3000/...，在模拟器 / 真机里 localhost 指向设备自身，
// 需要换成宿主机的局域网 IP（host 取自 EXPO_PUBLIC_API_URL，图片服务端口 3000 保持不变）
const API_HOST = process.env.EXPO_PUBLIC_API_URL?.trim().match(/^https?:\/\/([^/:]+)/)?.[1]
const resolveImageUrl = (url: string) =>
  API_HOST ? url.replace(/^(https?:\/\/)(localhost|127\.0\.0\.1)/, `$1${API_HOST}`) : url

export default function Courses(props: { courses: Course[]; title: string }) {
  const { courses, title } = props

  const renderItem = ({ item, index }: { item: Course; index: number }) => (
    <Link asChild href={{ pathname: '/courses/[id]', params: { id: String(item.id) } }}>
      <TouchableNativeFeedback>
        <View
          style={[
            styles.course,
            index === 0 ? styles.first : null,
            index === courses.length - 1 ? styles.last : null,
          ]}
        >
          <Image
            source={{ uri: resolveImageUrl(item.image) }}
            style={styles.image}
            contentFit="cover"
          ></Image>
          <View>
            <Text style={styles.name} numberOfLines={1}>
              {item.name}
            </Text>
            <View style={styles.contentWrapper}>
              <View style={styles.courseInfo}>
                <View style={styles.countWrapper}>
                  <Text style={styles.content}>全{item.chaptersCount}回</Text>
                </View>
                <Text style={styles.company} numberOfLines={2}>
                  {item.category.name}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </TouchableNativeFeedback>
    </Link>
  )

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <FlatList
        data={courses}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
      ></FlatList>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: 40,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 10,
    marginBottom: 10,
  },
  recommend: {
    marginTop: 10,
  },
  // 横向卡片：固定宽度 + 右侧间距，首尾再用 first / last 补上左右边距
  course: {
    width: 300,
    marginRight: 10,
    backgroundColor: '#ddd',
    borderRadius: 10,
  },
  countWrapper: {
    backgroundColor: '#1f99b0',
    height: 18,
    width: 46,
    borderRadius: 3,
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
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    paddingLeft: 10,
  },
  category: {
    marginTop: 6,
    fontSize: 12,
    color: '#777',
  },
  contentWrapper: {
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
  courseInfo: {
    marginLeft: 10,
    flex: 1,
  },
  content: {
    fontSize: 10,
    textAlign: 'center',
  },
  company: {
    width: 100,
    marginTop: 2,
    fontSize: 10,
    color: '#777',
  },
})
