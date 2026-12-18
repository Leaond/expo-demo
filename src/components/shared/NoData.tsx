import { SimpleLineIcons } from '@expo/vector-icons'
import { StyleSheet, Text, View } from 'react-native'

export default function NoData(props: { tips: string }) {
  const { tips } = props
  return (
    <View style={styles.container}>
      <SimpleLineIcons name="magnifier" size={30} color="#999"></SimpleLineIcons>
      <Text style={styles.tips}>{tips ?? '没有数据'}</Text>
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tips: {
    marginTop: 15,
    color: '#b5b5b5',
  },
})
