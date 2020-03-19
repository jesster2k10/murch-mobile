import {useCallback} from 'react'
import {Linking, Alert} from 'react-native'
import InAppBrowser from 'react-native-inappbrowser-reborn'
import {getDeepLink} from 'utils/links'

function useStripeAuthorize() {
  const deepLink = getDeepLink('callback')
  const openAuthorize = useCallback(
    async (uri: string) => {
      try {
        if (await InAppBrowser.isAvailable()) {
          const response = await InAppBrowser.openAuth(uri, deepLink, {
            modalEnabled: true,
            modalPresentationStyle: 'popover',
            readerMode: false,
            animated: true,
          })

          console.log(response)

          if (response.type === 'success' && response.url) {
            Linking.openURL(response.url)
          }
        } else {
          Linking.openURL(uri)
        }
      } catch (error) {
        Alert.alert('Failed to complete request', 'Please try again later')
      }
    },
    [deepLink],
  )
  return {openAuthorize}
}

export default useStripeAuthorize
