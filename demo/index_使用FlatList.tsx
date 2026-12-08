import { useCallback, useState } from "react";
import {
  FlatList,
  RefreshControl,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const INITIAL_POEMS = [
    {
      id: "1",
      title: "静夜思",
      author: "李白",
      content: "床前明月光，疑是地上霜。\n举头望明月，低头思故乡。",
    },
    {
      id: "2",
      title: "春晓",
      author: "孟浩然",
      content: "春眠不觉晓，处处闻啼鸟。\n夜来风雨声，花落知多少。",
    },
    {
      id: "3",
      title: "登鹳雀楼",
      author: "王之涣",
      content: "白日依山尽，黄河入海流。\n欲穷千里目，更上一层楼。",
    },
    {
      id: "4",
      title: "相思",
      author: "王维",
      content: "红豆生南国，春来发几枝。\n愿君多采撷，此物最相思。",
    },
    {
      id: "5",
      title: "悯农",
      author: "李绅",
      content: "锄禾日当午，汗滴禾下土。\n谁知盘中餐，粒粒皆辛苦。",
    },
    {
      id: "6",
      title: "绝句",
      author: "杜甫",
      content:
        "两个黄鹂鸣翠柳，一行白鹭上青天。\n窗含西岭千秋雪，门泊东吴万里船。",
    },
    {
      id: "7",
      title: "望庐山瀑布",
      author: "李白",
      content:
        "日照香炉生紫烟，遥看瀑布挂前川。\n飞流直下三千尺，疑是银河落九天。",
    },
    {
      id: "8",
      title: "早发白帝城",
      author: "李白",
      content:
        "朝辞白帝彩云间，千里江陵一日还。\n两岸猿声啼不住，轻舟已过万重山。",
    },
    {
      id: "9",
      title: "送元二使安西",
      author: "王维",
      content:
        "渭城朝雨浥轻尘，客舍青青柳色新。\n劝君更尽一杯酒，西出阳关无故人。",
    },
    {
      id: "10",
      title: "出塞",
      author: "王昌龄",
      content:
        "秦时明月汉时关，万里长征人未还。\n但使龙城飞将在，不教胡马度阴山。",
    },
    {
      id: "11",
      title: "山行",
      author: "杜牧",
      content:
        "远上寒山石径斜，白云生处有人家。\n停车坐爱枫林晚，霜叶红于二月花。",
    },
    {
      id: "12",
      title: "泊船瓜洲",
      author: "王安石",
      content:
        "京口瓜洲一水间，钟山只隔数重山。\n春风又绿江南岸，明月何时照我还。",
    },
    {
      id: "13",
      title: "题西林壁",
      author: "苏轼",
      content:
        "横看成岭侧成峰，远近高低各不同。\n不识庐山真面目，只缘身在此山中。",
    },
    {
      id: "14",
      title: "游子吟",
      author: "孟郊",
      content:
        "慈母手中线，游子身上衣。\n临行密密缝，意恐迟迟归。\n谁言寸草心，报得三春晖。",
    },
    {
      id: "15",
      title: "江雪",
      author: "柳宗元",
      content: "千山鸟飞绝，万径人踪灭。\n孤舟蓑笠翁，独钓寒江雪。",
    },
    {
      id: "16",
      title: "寻隐者不遇",
      author: "贾岛",
      content: "松下问童子，言师采药去。\n只在此山中，云深不知处。",
    },
    {
      id: "17",
      title: "枫桥夜泊",
      author: "张继",
      content:
        "月落乌啼霜满天，江枫渔火对愁眠。\n姑苏城外寒山寺，夜半钟声到客船。",
    },
    {
      id: "18",
      title: "凉州词",
      author: "王翰",
      content:
        "葡萄美酒夜光杯，欲饮琵琶马上催。\n醉卧沙场君莫笑，古来征战几人回。",
    },
    {
      id: "19",
      title: "咏鹅",
      author: "骆宾王",
      content: "鹅，鹅，鹅，曲项向天歌。\n白毛浮绿水，红掌拨清波。",
    },
    {
      id: "20",
      title: "忆江南",
      author: "白居易",
      content:
        "江南好，风景旧曾谙。\n日出江花红胜火，春来江水绿如蓝。\n能不忆江南？",
    },
    {
      id: "21",
      title: "登高",
      author: "杜甫",
      content:
        "风急天高猿啸哀，渚清沙白鸟飞回。\n无边落木萧萧下，不尽长江滚滚来。",
    },
    {
      id: "22",
      title: "无题",
      author: "李商隐",
      content:
        "相见时难别亦难，东风无力百花残。\n春蚕到死丝方尽，蜡炬成灰泪始干。",
    },
    {
      id: "23",
      title: "望岳",
      author: "杜甫",
      content:
        "岱宗夫如何？齐鲁青未了。\n造化钟神秀，阴阳割昏晓。\n荡胸生曾云，决眦入归鸟。\n会当凌绝顶，一览众山小。",
    },
    {
      id: "24",
      title: "饮酒·其五",
      author: "陶渊明",
      content:
        "结庐在人境，而无车马喧。\n问君何能尔？心远地自偏。\n采菊东篱下，悠然见南山。",
    },
    {
      id: "25",
      title: "竹里馆",
      author: "王维",
      content: "独坐幽篁里，弹琴复长啸。\n深林人不知，明月来相照。",
    },
    {
      id: "26",
      title: "鹿柴",
      author: "王维",
      content: "空山不见人，但闻人语响。\n返景入深林，复照青苔上。",
    },
    {
      id: "27",
      title: "黄鹤楼送孟浩然之广陵",
      author: "李白",
      content:
        "故人西辞黄鹤楼，烟花三月下扬州。\n孤帆远影碧空尽，唯见长江天际流。",
    },
    {
      id: "28",
      title: "春夜喜雨",
      author: "杜甫",
      content: "好雨知时节，当春乃发生。\n随风潜入夜，润物细无声。",
    },
    {
      id: "29",
      title: "清明",
      author: "杜牧",
      content:
        "清明时节雨纷纷，路上行人欲断魂。\n借问酒家何处有？牧童遥指杏花村。",
    },
    {
      id: "30",
      title: "九月九日忆山东兄弟",
      author: "王维",
      content:
        "独在异乡为异客，每逢佳节倍思亲。\n遥知兄弟登高处，遍插茱萸少一人。",
    },
    {
      id: "31",
      title: "望天门山",
      author: "李白",
      content:
        "天门中断楚江开，碧水东流至此回。\n两岸青山相对出，孤帆一片日边来。",
    },
    {
      id: "32",
      title: "乌衣巷",
      author: "刘禹锡",
      content:
        "朱雀桥边野草花，乌衣巷口夕阳斜。\n旧时王谢堂前燕，飞入寻常百姓家。",
    },
    {
      id: "33",
      title: "江南春",
      author: "杜牧",
      content:
        "千里莺啼绿映红，水村山郭酒旗风。\n南朝四百八十寺，多少楼台烟雨中。",
    },
    {
      id: "34",
      title: "春宵",
      author: "苏轼",
      content:
        "春宵一刻值千金，花有清香月有阴。\n歌管楼台声细细，秋千院落夜沉沉。",
    },
    {
      id: "35",
      title: "晓出净慈寺送林子方",
      author: "杨万里",
      content:
        "毕竟西湖六月中，风光不与四时同。\n接天莲叶无穷碧，映日荷花别样红。",
    },
    {
      id: "36",
      title: "小池",
      author: "杨万里",
      content:
        "泉眼无声惜细流，树阴照水爱晴柔。\n小荷才露尖尖角，早有蜻蜓立上头。",
    },
    {
      id: "37",
      title: "题临安邸",
      author: "林升",
      content:
        "山外青山楼外楼，西湖歌舞几时休？\n暖风熏得游人醉，直把杭州作汴州。",
    },
    {
      id: "38",
      title: "石灰吟",
      author: "于谦",
      content:
        "千锤万凿出深山，烈火焚烧若等闲。\n粉骨碎身浑不怕，要留清白在人间。",
    },
    {
      id: "39",
      title: "己亥杂诗",
      author: "龚自珍",
      content:
        "九州生气恃风雷，万马齐喑究可哀。\n我劝天公重抖擞，不拘一格降人才。",
    },
    {
      id: "40",
      title: "将进酒",
      author: "李白",
      content:
        "君不见，黄河之水天上来，奔流到海不复回。\n君不见，高堂明镜悲白发，朝如青丝暮成雪。\n人生得意须尽欢，莫使金樽空对月。\n天生我材必有用，千金散尽还复来。",
    },
  ];
  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);
  type ItemProps = { title: string };
  const Item = ({ title }: ItemProps) => (
    <View style={styles.item}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
  return (
    <SafeAreaView>
      <FlatList
        data={INITIAL_POEMS}
        renderItem={({ item }) => <Item title={item.title} />}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<Text>插入第一个组件</Text>}
        ListFooterComponent={<Text>no more ...</Text>}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        onEndReached={() => console.log("触底了")}
        onEndReachedThreshold={0.1}
      ></FlatList>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight || 0,
  },
  item: {
    backgroundColor: "#f9c2ff",
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
  },
  title: {
    fontSize: 32,
  },
});
