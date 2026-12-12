import useFetchData from '@/hooks/useFetchData'
import type { Article } from '@/types'
import { FlatList, StyleSheet, Text, View } from 'react-native'

export default function Index() {
  const { data } = useFetchData('/articles')
  const articles = data?.articles ?? []

  const renderItem = ({ item, index }: { item: Article; index: number }) => {
    return (
      <View>
        <Text>{item.title}</Text>
      </View>
    )
  }
  return <FlatList data={articles} renderItem={renderItem}></FlatList>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
