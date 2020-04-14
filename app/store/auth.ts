import AsyncStorage from '@react-native-community/async-storage'
import pick from 'lodash/pick'
import isEmpty from 'lodash/isEmpty'
import equal from 'shallowequal'
import {AxiosResponse} from 'axios'

enum Keys {
  AUTH_HEADERS = 'AUTH_HEADERS',
  CURRENT_USER = 'CURRENT_USER',
}

export function storeAuthHeaders(authHeaders: object) {
  return AsyncStorage.setItem(Keys.AUTH_HEADERS, JSON.stringify(authHeaders))
}

export function storeAuthResponse(authToken: any, user: any) {
  return Promise.all([
    AsyncStorage.setItem(Keys.AUTH_HEADERS, JSON.stringify(authToken)),
    AsyncStorage.setItem(Keys.CURRENT_USER, JSON.stringify(user)),
  ])
}

export async function getAuthHeaders(): Promise<AuthToken | null> {
  try {
    const item = await AsyncStorage.getItem(Keys.AUTH_HEADERS)
    if (!item) return null
    return JSON.parse(item)
  } catch (error) {
    return null
  }
}

export async function clearAuthHeaders() {
  return AsyncStorage.removeItem(Keys.AUTH_HEADERS)
}

export const setHeadersFromResponse = (
  originalAuthHeaders?: AuthToken | null,
) => async (response: AxiosResponse) => {
  const {headers} = response
  const authHeaders = pick(headers, [
    'access-token',
    'token-type',
    'expiry',
    'client',
    'uid',
  ])
  if (!isEmpty(authHeaders) && !equal(originalAuthHeaders, authHeaders)) {
    await storeAuthHeaders(authHeaders)
  }
  return response.data
}
