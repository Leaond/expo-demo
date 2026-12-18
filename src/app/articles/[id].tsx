import useFetchData from '@/hooks/useFetchData'
import { useLocalSearchParams } from 'expo-router'
import { StyleSheet, View } from 'react-native'
import { WebView } from 'react-native-webview'

export default function articleDetail() {
  const { id } = useLocalSearchParams()
  const { data } = useFetchData('/articles/:id', { id })
  const content = data?.article?.content
  console.log('→→→→→→→→→→→→→→', data)
  return (
    <View style={styles.container}>
      <WebView source={{ html: content }}></WebView>
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    // marginTop: Constants.statusBarHeight,
  },
})
