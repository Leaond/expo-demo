import { useCallback, useState } from "react";
import { RefreshControl, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);
  return (
    <SafeAreaView>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Text style={styles.line}>
          君不见，黄河之水天上来，奔流到海不复回。
        </Text>
        <Text style={styles.line}>
          君不见，高堂明镜悲白发，朝如青丝暮成雪。
        </Text>
        <Text style={styles.line}>人生得意须尽欢，莫使金樽空对月。</Text>
        <Text style={styles.line}>天生我材必有用，千金散尽还复来。</Text>
        <Text style={styles.line}>烹羊宰牛且为乐，会须一饮三百杯。</Text>
        <Text style={styles.line}>岑夫子，丹丘生，将进酒，杯莫停。</Text>
        <Text style={styles.line}>与君歌一曲，请君为我倾耳听。</Text>
        <Text style={styles.line}>钟鼓馔玉不足贵，但愿长醉不复醒。</Text>
        <Text style={styles.line}>古来圣贤皆寂寞，惟有饮者留其名。</Text>
        <Text style={styles.line}>陈王昔时宴平乐，斗酒十千恣欢谑。</Text>
        <Text style={styles.line}>主人何为言少钱，径须沽取对君酌。</Text>
        <Text style={styles.line}>
          五花马，千金裘，呼儿将出换美酒，与尔同销万古愁。
        </Text>
        <Text style={styles.line}>
          君不见，黄河之水天上来，奔流到海不复回。
        </Text>
        <Text style={styles.line}>
          君不见，高堂明镜悲白发，朝如青丝暮成雪。
        </Text>
        <Text style={styles.line}>人生得意须尽欢，莫使金樽空对月。</Text>
        <Text style={styles.line}>天生我材必有用，千金散尽还复来。</Text>
        <Text style={styles.line}>烹羊宰牛且为乐，会须一饮三百杯。</Text>
        <Text style={styles.line}>岑夫子，丹丘生，将进酒，杯莫停。</Text>
        <Text style={styles.line}>与君歌一曲，请君为我倾耳听。</Text>
        <Text style={styles.line}>钟鼓馔玉不足贵，但愿长醉不复醒。</Text>
        <Text style={styles.line}>古来圣贤皆寂寞，惟有饮者留其名。</Text>
        <Text style={styles.line}>陈王昔时宴平乐，斗酒十千恣欢谑。</Text>
        <Text style={styles.line}>主人何为言少钱，径须沽取对君酌。</Text>
        <Text style={styles.line}>
          五花马，千金裘，呼儿将出换美酒，与尔同销万古愁。
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  line: {
    fontSize: 18,
    lineHeight: 30,
    marginBottom: 10,
  },
});
