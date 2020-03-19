import axios from 'axios'
import {getAuthHeaders} from './auth'

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
})

api.interceptors.request.use(async config => {
  const configuration = config
  const authHeaders = await getAuthHeaders()

  if (authHeaders) {
    configuration.headers = {
      ...configuration.headers,
      'access-token': authHeaders.accessToken,
      client: authHeaders.client,
      expiry: authHeaders.expiry,
      uid: authHeaders.uid,
      'token-type': authHeaders.tokenType,
    }
  }

  console.log(configuration.headers)

  return configuration
})

export default api
