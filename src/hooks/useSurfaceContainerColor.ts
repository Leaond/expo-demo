import type { ColorValue } from 'react-native'

/**
 * 非 Android 平台没有 Material 调色板，返回 undefined 表示沿用组件默认样式。
 */
export function useSurfaceContainerColor(): ColorValue | undefined {
  return undefined
}
