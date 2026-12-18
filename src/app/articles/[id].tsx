import { useLocalSearchParams } from 'expo-router'
import { StyleSheet } from 'react-native'
import ProcessWebView from '@/components/shared/ProcessWebView'

export default function articleDetail() {
  const baseURL = process.env.EXPO_PUBLIC_API_URL
  const { id } = useLocalSearchParams()
  const uri = `${baseURL}/articles/${id}/info`
  return <ProcessWebView source={{ uri }} />
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
})
