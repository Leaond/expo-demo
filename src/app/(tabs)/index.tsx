import { Link } from 'expo-router'
import { StyleSheet, View } from 'react-native'

export default function Index() {
  return (
    <View style={styles.container}>
      <Link href="/courses/1">首页</Link>
      <Link href="/teachers/1">打开模态页</Link>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
