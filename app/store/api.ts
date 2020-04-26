/* eslint-disable global-require */
import axios, {AxiosResponse} from 'axios'
import {authService, ErrorsService} from 'services'

const api = axios.create({
  baseURL: 'http://172.20.10.2:3000/api',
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
