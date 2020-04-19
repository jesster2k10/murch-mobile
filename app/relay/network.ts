import {Network, FetchFunction, QueryResponseCache} from 'relay-runtime'
import api from 'store/api'
import createSubscriptionHandler from './subscriptions'
import { GRAPHQL_URI } from 'react-native-dotenv'
import { AxiosRequestConfig } from 'axios'

const oneMinute = 60 * 1000
const cache = new QueryResponseCache({size: 250, ttl: oneMinute})

const fetchQuery: FetchFunction = async (operation, variables, cacheConfig) => {
  const queryID = operation.text
  const isMutation = operation.operationKind === 'mutation'
  const isQuery = operation.operationKind === 'query'
  const forceFetch = cacheConfig && cacheConfig.force
  const fromCache = cache.get(queryID!, variables)
  if (isQuery && fromCache !== null && !forceFetch) {
    return fromCache
  }

  const config: AxiosRequestConfig = {
    method: 'POST',
    data: {
      query: operation.text,
      variables,
    },
  }

  // Otherwise, fetch data from server
  return api(GRAPHQL_URI, config)
    .then(response => response.data)
    .then((json) => {
      if (isQuery && json) {
        cache.set(queryID!, variables, json)
      }

      if (isMutation) {
        cache.clear()
      }
      return json
    })
}

const subscriptionHandler = createSubscriptionHandler(fetchQuery)

export default Network.create(fetchQuery, subscriptionHandler)
