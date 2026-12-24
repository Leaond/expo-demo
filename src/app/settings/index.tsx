import { useSurfaceContainerColor } from '@/hooks/useSurfaceContainerColor'
import { FieldGroup, Host, Icon, ListItem, Text } from '@expo/ui'
import { fillMaxWidth } from '@expo/ui/jetpack-compose/modifiers'
import * as Linking from 'expo-linking'
import { Platform } from 'react-native'

const CHEVRON = Icon.select({
  ios: 'chevron.right',
  android: require('@expo/material-symbols/chevron_right.xml'),
})

export default function Index() {
  return (
    <Host style={{ flex: 1 }}>
      <SettingsList />
    </Host>
  )
}

const onPressLogOut = () => {}

function SettingsList() {
  const surfaceContainer = useSurfaceContainerColor()
  // Section 背景与 ListItem 容器同色，抹掉同一 section 内行与行之间的间隔线
  const sectionStyle = surfaceContainer
    ? { backgroundColor: surfaceContainer, borderRadius: 20 }
    : undefined

  return (
    <FieldGroup>
      <FieldGroup.Section style={sectionStyle}>
        <ListItem
          trailing={<Icon name={CHEVRON} size={20} color="gray" />}
          onPress={() => Linking.openURL('https://www.baidu.com')}
        >
          Wiki
        </ListItem>
        <ListItem trailing={<Icon name={CHEVRON} size={20} color="gray" />}>常用站点</ListItem>
      </FieldGroup.Section>

      <FieldGroup.Section style={sectionStyle}>
        <ListItem trailing={<Icon name={CHEVRON} size={20} color="gray" />}>关于</ListItem>
        <ListItem trailing={<Icon name={CHEVRON} size={20} color="gray" />}>使用条款</ListItem>
        <ListItem trailing={<Icon name={CHEVRON} size={20} color="gray" />}>隐私政策</ListItem>
        <ListItem trailing={<Icon name={CHEVRON} size={20} color="gray" />}>App备案号</ListItem>
      </FieldGroup.Section>

      <FieldGroup.Section style={sectionStyle}>
        <ListItem trailing={<Icon name={CHEVRON} size={20} color="gray" />}>注销账户</ListItem>
      </FieldGroup.Section>

      <FieldGroup.Section style={sectionStyle}>
        <ListItem onPress={onPressLogOut}>
          <Text
            textStyle={{ color: 'red', textAlign: 'center' }}
            style={{ width: '100%' }}
            modifiers={Platform.OS === 'android' ? [fillMaxWidth()] : undefined}
          >
            退出登录
          </Text>
        </ListItem>
      </FieldGroup.Section>
    </FieldGroup>
  )
}
