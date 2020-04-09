/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable global-require */
import axios from 'axios'
import {Alert} from 'react-native'
import isEmpty from 'lodash/isEmpty'
import {navigate} from '../navigation/service'
import {routes} from '../navigation/routes'
import {getAuthHeaders, clearAuthHeaders} from './auth'

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
})

if (__DEV__) {
  const {errorLogger} = require('axios-logger')
  api.interceptors.response.use(response => response, errorLogger)
}

api.interceptors.request.use(async oldConfig => {
  const config = oldConfig
  const authHeaders = await getAuthHeaders()

  if (!isEmpty(authHeaders)) {
    config.headers = {
      ...config.headers,
      ...authHeaders,
    }
  }

  return config
})

export default api
