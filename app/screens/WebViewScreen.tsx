import React from 'react'
import {View, ActivityIndicator, StyleSheet} from 'react-native'
import {ErrorState, Container} from 'components'
import WebView from 'react-native-webview'
import {useRoute} from '@react-navigation/native'

const WebViewScreen = () => {
  // @ts-ignore
  const {params: {target} = {}} = useRoute()
  const renderLoading = () => (
    <View style={styles.centered}>
      <ActivityIndicator size="large" />
    </View>
  )
  const renderError = () => <ErrorState message="Failed to load" />

  return (
    <Container>
      <WebView
        source={{uri: target}}
        style={styles.webView}
        renderLoading={renderLoading}
        renderError={renderError}
        startInLoadingState
      />
    </Container>
  )
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  webView: {
    flex: 1,
  },
})

export default WebViewScreen
