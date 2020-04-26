import urlHelpers from 'helpers/url'
import InAppBrowser from 'react-native-inappbrowser-reborn'
import {Linking} from 'react-native'
import authService from './auth'

type ConnectionMode = 'link-account' | 'create-account'

class SocialService {
  constructor(
    protected readonly provider: OmniauthProvider,
    protected readonly connectionMode?: ConnectionMode,
  ) {}

  async url() {
    const {connectionMode, provider, redirectUri} = this
    let url = urlHelpers.identitySetupUrl(provider)
    url = `${url}?redirect_uri=${redirectUri}`

    if (connectionMode === 'link-account') {
      const accessToken = await authService.fetchAccessToken()
      url = `${url}&access_token=${accessToken}`
    }

    return url
  }

  get redirectUri() {
    const {provider} = this
    return urlHelpers.deepLink(`callback/omniauth/${provider}`)
  }

  presentLogin = async () => {
    const {redirectUri} = this
    const url = await this.url()

    try {
      if (await InAppBrowser.isAvailable()) {
        await InAppBrowser.openAuth(url, redirectUri)
      } else {
        Linking.openURL(url)
      }
    } catch (error) {
      Linking.openURL(url)
    }
  }
}

export default SocialService
