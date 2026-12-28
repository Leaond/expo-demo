import { Loading } from '@/components/shared/Loading'
import type { ComponentType } from 'react'
import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import type { WebViewProps } from 'react-native-webview'
import WebViewBase from 'react-native-webview'

// react-native-webview 14.0.1 的 index.d.ts 中类组件泛型默认值为 P = undefined，
// 使 props 类型 WebViewProps & P 收敛为 never，JSX 传参会报 TS2769；这里按真实 props 重新标注组件类型
const WebView = WebViewBase as unknown as ComponentType<WebViewProps>

function ProgressBar({ progress }: { progress: number }) {
  if (progress <= 0 || progress >= 1) return null
  const width: `${number}%` = `${progress * 100}%`
  return (
    <View style={styles.progressTrack}>
      <View style={[styles.progressFill, { width }]} />
    </View>
  )
}

export default function ProcessWebView(props: WebViewProps) {
  const [progress, setProgress] = useState(0)
  return (
    <View style={styles.container}>
      <ProgressBar progress={progress} />
      <WebView
        startInLoadingState
        onLoadProgress={({ nativeEvent }) => {
          setProgress(nativeEvent.progress)
        }}
        renderLoading={() => (
          <View style={styles.loadingContainer}>
            <Loading />
          </View>
        )}
        {...props}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  progressTrack: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: 'rgba(0, 0, 0, 0.06)',
    zIndex: 1,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#208AEF',
    borderRadius: 2,
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
})
