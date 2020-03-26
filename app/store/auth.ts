import AsyncStorage from '@react-native-community/async-storage'
import {SignInMutationResponse} from 'generated/SignInMutation.graphql'

enum Keys {
  AUTH_HEADERS = 'AUTH_HEADERS',
  CURRENT_USER = 'CURRENT_USER',
  ACCESS_TOKEN = 'ACCESS_TOKEN',
  REFRESH_TOKEN = 'REFRESH_TOKEN',
}

export function storeTokens(accessToken: string, refreshToken: string) {
  return AsyncStorage.multiSet([
    [Keys.ACCESS_TOKEN, accessToken],
    [Keys.REFRESH_TOKEN, refreshToken],
  ])
}

export function storeSignInMutationResponse(response: SignInMutationResponse) {
  if (!response.signIn?.authToken) return null
  const {
    signIn: {
      authToken: {accessToken, refreshToken},
      user,
    },
  } = response
  return AsyncStorage.multiSet([
    [Keys.ACCESS_TOKEN, accessToken],
    [Keys.REFRESH_TOKEN, refreshToken],
    [Keys.CURRENT_USER, JSON.stringify(user)],
  ])
}

export async function getTokens() {
  try {
    const accessToken = await AsyncStorage.getItem(Keys.ACCESS_TOKEN)
    const refreshToken = await AsyncStorage.getItem(Keys.REFRESH_TOKEN)
    return {accessToken, refreshToken}
  } catch (error) {
    return null
  }
}

export async function getAccessToken() {
  try {
    const token = await AsyncStorage.getItem(Keys.ACCESS_TOKEN)
    return token
  } catch (error) {
    return null
  }
}

export async function destroyTokens() {
  return AsyncStorage.multiRemove([
    Keys.REFRESH_TOKEN,
    Keys.ACCESS_TOKEN,
    Keys.CURRENT_USER,
  ])
}

export async function getRefreshToken() {
  try {
    const token = await AsyncStorage.getItem(Keys.REFRESH_TOKEN)
    return token
  } catch (error) {
    return null
  }
}

export async function setAuthHeadersFromResponse(response: Response) {
  const {} = response.headers
  return response
}
