import { useMaterialColors } from '@expo/ui/jetpack-compose'
import type { ColorValue } from 'react-native'

/**
 * 取当前 Host 主题的 surfaceContainer 颜色，即 FieldGroup.Section 内 ListItem 的默认容器色。
 * 把它铺在 Section 背景上，同一 Section 内行与行之间的缝隙就会与行同色，看起来不再有间隔线。
 */
export function useSurfaceContainerColor(): ColorValue | undefined {
  return useMaterialColors().surfaceContainer
}
