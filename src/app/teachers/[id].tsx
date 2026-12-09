import { StyleSheet, Text, View } from 'react-native'

export default function Teacher() {
  return (
    <View style={styles.container}>
      <Text>老师详情页</Text>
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
