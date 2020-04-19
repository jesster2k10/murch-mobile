import AsyncStorage from '@react-native-community/async-storage'
import {API_URI} from 'react-native-dotenv'
import {AxiosRequestConfig} from 'axios'
import {Alert} from 'react-native'
import {navigate} from 'navigation/service'

enum Keys {
  AccessToken = '@auth/AccessToken',
  RefreshToken = '@auth/RefreshToken',
}

/**
 * A service class for handling authentication
 */
class AuthService {
  /**
   * Returns the stored access token and refresh pair
   */
  fetchTokens = async () => {
    try {
      const accessToken = await AsyncStorage.getItem(Keys.AccessToken)
      const refreshToken = await AsyncStorage.getItem(Keys.RefreshToken)
      console.log(
        `[Auth Service]: fetched tokens - ${accessToken}, ${refreshToken}`,
      )
      return {accessToken, refreshToken}
    } catch (error) {
      return {}
    }
  }

  /**
   * Returns the stored access token
   */
  fetchAccessToken = async () => {
    try {
      const token = await AsyncStorage.getItem(Keys.AccessToken)
      console.log(`[Auth Service]: fetched access token: ${token}`)
      return token
    } catch (error) {
      return null
    }
  }

  /**
   * Returns the stored refresh token
   */
  fetchRefreshToken = async () => {
    try {
      const token = await AsyncStorage.getItem(Keys.RefreshToken)
      console.log(`[Auth Service]: fetched refresh token: ${token}`)
      return token
    } catch (error) {
      return null
    }
  }

  /**
   * Saves the access token and refresh token pair
   */
  storeTokens = (accessToken: string, refreshToken: string) => {
    return AsyncStorage.multiSet([
      [Keys.AccessToken, accessToken],
      [Keys.RefreshToken, refreshToken],
    ])
  }

  /**
   * Removes both the stored refresh and access token pair
   */
  destroyTokens = () => {
    return AsyncStorage.multiRemove([Keys.RefreshToken, Keys.AccessToken])
  }

  /**
   * Returns the authorization header with the access token
   */
  generateAuthHeader = async () => {
    try {
      const token = await this.fetchAccessToken()
      return {
        Authorization: `Bearer ${token}`,
      }
    } catch (error) {
      return {}
    }
  }

  /**
   * Refreshes an access token and returns a new axios request config
   * @param config {AxiosRequestConfig} - The original configuration for the request
   */
  refreshAccessToken = async (
    config: AxiosRequestConfig,
  ): Promise<AxiosRequestConfig> => {
    const refresh_token = await this.fetchRefreshToken()
    const {token} = await fetch(`${API_URI}/tokens`, {
      method: 'POST',
      body: JSON.stringify({
        data: {refresh_token},
      }),
    }).then((response) => response.json())
    await this.storeTokens(token.access_token, token.refresh_token)

    return {
      ...config,
      headers: {
        ...config.headers,
        Authorization: `Bearer: ${token.access_token}`,
      },
    }
  }

  /**
   * Un-authenticate a user if the refresh token/access token is no longer valid
   */
  unAuthenticate = async () => {
    await this.destroyTokens()
    Alert.alert('You have been logged out', undefined, [
      {text: 'Ok', onPress: () => navigate('Auth', {})},
    ])
  }
}

const authService = new AuthService()
export default authService
