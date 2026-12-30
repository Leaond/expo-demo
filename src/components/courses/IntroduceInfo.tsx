import type { Course } from '@/types'
import { resolveImageUrl } from '@/utils'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Image } from 'expo-image'
import { StyleSheet, Text, View } from 'react-native'

export default function IntroduceInfo({ course }: { course: Course }) {
  return (
    <View style={styles.container}>
      <Image style={styles.bgImage} source={{ uri: resolveImageUrl(course.image) }}></Image>
      <View style={styles.cover}>
        <Text style={{ fontSize: 18, fontWeight: 500 }}>{course.name}</Text>
        <View style={styles.titleInfo} nativeBackgroundAndroid={}>
          <View>
            <Text>全{course.chaptersCount}回</Text>
            <Text style={{ marginTop: 4, color: '#999' }}>{course.createdAt}</Text>
          </View>
          <View style={styles.rowFlex}>
            <MaterialCommunityIcons name="share" size={20}>
              分享
            </MaterialCommunityIcons>
            <MaterialCommunityIcons name="heart-outline" size={20}>
              1
            </MaterialCommunityIcons>
          </View>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: 280,
    position: 'relative',
  },
  bgImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  cover: {
    width: '100%',
    height: 120,
    position: 'absolute',
    bottom: 0,
    padding: 10,
    paddingTop: 20,
    paddingRight: 20,
    backgroundImage: 'linear-gradient(to bottom, #f9f3f4, #ece0c6, #fbf3b0)',
  },
  titleInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    alignItems: 'center',
  },
  rowFlex: {
    flexDirection: 'row',
    gap: 20,
  },
})
