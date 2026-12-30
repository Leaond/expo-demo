import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

const NetworkError = (props: any) => {
  const title: string = props.title || '抱歉，网络出现错误了！'
  const { onReload } = props
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <SimpleLineIcons name={'drawer'} size={150} color={'#ddd'} />
      <Text>{title}</Text>

      <TouchableOpacity style={styles.reload} onPress={onReload}>
        <Text style={styles.label}>重新加载</Text>
      </TouchableOpacity>
    </View>
  )
}
export default NetworkError

const styles = StyleSheet.create({
  reload: {
    marginTop: 10,
    backgroundColor: '#1f99b0',
    height: 40,
    borderRadius: 4,
    paddingLeft: 10,
    paddingRight: 10,
  },
  label: {
    color: '#fff',
    lineHeight: 40,
  },
})
