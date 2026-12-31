import type { Course } from '@/types'
import { StyleSheet, Text, View } from 'react-native'

export default function CourseDetail({ course }: { course: Course }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>课程介绍</Text>
      <Text> {course.content}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 10,
  },
  title: {
    fontWeight: '400',
    fontSize: 16,
  },
})
