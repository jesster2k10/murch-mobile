import {OMNIAUTH_URI, DEEP_LINK_SCHEME, API_URI} from 'react-native-dotenv'
import {Platform} from 'react-native'

class UrlHelpers {
  omniauthUrl(provider: OmniauthProvider) {
    return this.parameterizedUrl(OMNIAUTH_URI, 'provider', provider)
  }

  identitySetupUrl(provider: OmniauthProvider) {
    return `${API_URI}/identities/${provider}/setup`
  }

  deepLink(path: string) {
    const scheme = DEEP_LINK_SCHEME
    const prefix = Platform.select({
      android: `${scheme}://my-host/`,
      ios: `${scheme}://`,
    })
    return prefix + path
  }

  private parameterizedUrl(
    url: string,
    parameter: string,
    parameterValue: string,
  ) {
    return url.replace(`:${parameter}`, parameterValue)
  }
}

const urlHelpers = new UrlHelpers()
export default urlHelpers
