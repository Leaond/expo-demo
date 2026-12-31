import type { ChaptersResponse } from '@/types/index'
import { Image } from 'expo-image'
import { StyleSheet, Text, View } from 'react-native'

export default function CourseItem({ item }: { item: ChaptersResponse }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.time}>{item.createdAt}</Text>
      </View>
      <View style={styles.cover}>
        <Image style={styles.image}></Image>
        <View style={styles.chapterContainer}>
          <Text style={{ fontSize: 12 }}>第{item.rank}章</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 80,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
  },
  title: {
    fontWeight: '500',
  },
  time: {
    color: '#999',
    marginTop: 10,
  },
  cover: {
    width: 80,
    height: '100%',
    position: 'relative',
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: 'red',
  },
  image: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  chapterContainer: {
    width: '100%',
    height: 20,
    alignItems: 'center',
    position: 'absolute',
    bottom: 0,
  },
})
