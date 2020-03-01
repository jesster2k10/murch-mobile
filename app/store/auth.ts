import AsyncStorage from '@react-native-community/async-storage'

enum Keys {
  AUTH_HEADERS = 'AUTH_HEADERS',
  CURRENT_USER = 'CURRENT_USER',
}

export function storeAuthResponse(authToken: any, user: any) {
  return Promise.all([
    AsyncStorage.setItem(Keys.AUTH_HEADERS, JSON.stringify(authToken)),
    AsyncStorage.setItem(Keys.CURRENT_USER, JSON.stringify(user)),
  ])
}

export async function getAuthHeaders(): Promise<Record<string, any> | null> {
  try {
    const item = await AsyncStorage.getItem(Keys.AUTH_HEADERS)
    if (!item) return null
    return JSON.parse(item)
  } catch (error) {
    return null
  }
}

export async function setAuthHeadersFromResponse(response: Response) {
  return response
}
