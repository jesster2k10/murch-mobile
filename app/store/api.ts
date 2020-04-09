import axios, {AxiosResponse} from 'axios'
import {Alert} from 'react-native'
import {navigate} from '../navigation/service'
import {routes} from '../navigation/routes'
import {getTokens, getRefreshToken, storeTokens, destroyTokens} from './auth'

const api = axios.create({
  baseURL: 'http://172.20.10.2:3000/api',
})

if (__DEV__) {
  const {errorLogger} = require('axios-logger')
  api.interceptors.response.use(response => response, errorLogger)
}

api.interceptors.request.use(async config => {
  const configuration = config
  const tokens = await getTokens()

  if (tokens) {
    configuration.headers = {
      ...configuration.headers,
      Authorization: `Bearer ${tokens.accessToken}`,
    }
  }

  return configuration
})

const createRefreshInterceptor = () => {
  const refresh = async (response: AxiosResponse) => {
    api.interceptors.response.eject(interceptor)

    try {
      const existingRefreshToken = await getRefreshToken()
      const {
        data: {
          token: {refresh_token, access_token},
        },
      } = await api.post('/tokens', {
        data: {refresh_token: existingRefreshToken},
      })
      await storeTokens(access_token, refresh_token)
      const config = {
        ...response.config,
        headers: {
          ...response.config.headers,
          Authorization: `Bearer ${access_token}`,
        },
      }
      return api(config)
    } catch (err) {
      await destroyTokens()
      Alert.alert('You have been logged out', undefined, [
        {text: 'Ok', onPress: () => navigate(routes.main.auth, {})},
      ])
      return Promise.reject(err)
    } finally {
      createRefreshInterceptor()
    }
  }

  const interceptor = api.interceptors.response.use(
    async response => {
      if (response.data?.errors && response.headers['graphql-client']) {
        const authenticationError = response.data?.errors.find(
          (error: any) => error.message === 'authentication required',
        )
        if (authenticationError) {
          return refresh(response)
        }
      }

      return response
    },
    async error => {
      if (error.status !== 401) {
        return Promise.reject(error)
      }

      return refresh(error.response)
    },
  )
}

createRefreshInterceptor()

export default api
