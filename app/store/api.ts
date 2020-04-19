/* eslint-disable global-require */
import axios, {AxiosResponse} from 'axios'
import {authService, ErrorsService} from 'services'
import {API_URI} from 'react-native-dotenv'

const api = axios.create({
  baseURL: API_URI,
})

if (__DEV__) {
  const {errorLogger} = require('axios-logger')
  api.interceptors.response.use((response) => response, errorLogger)
}

api.interceptors.request.use(async (config) => {
  const authHeaders = await authService.generateAuthHeader()
  return {
    ...config,
    headers: {
      ...config.headers,
      ...authHeaders,
    },
  }
})

const createRefreshInterceptor = () => {
  const refresh = async ({config}: AxiosResponse) => {
    api.interceptors.response.eject(interceptor)

    const handleRefreshError = async (error: Error) => {
      await authService.unAuthenticate()
      return Promise.reject(error)
    }

    return authService
      .refreshAccessToken(config)
      .then(api)
      .catch(handleRefreshError)
      .finally(createRefreshInterceptor)
  }

  const interceptor = api.interceptors.response.use(
    (response) => {
      const {isAuthenticateError} = new ErrorsService(response)
      if (isAuthenticateError) {
        return refresh(response)
      }

      return response
    },
    (error) => {
      const {isAuthenticateError} = new ErrorsService(null, error)
      if (isAuthenticateError) {
        return refresh(error.response)
      }

      return Promise.reject(error)
    },
  )
}

createRefreshInterceptor()

export default api
