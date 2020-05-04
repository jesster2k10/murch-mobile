import {Network, FetchFunction, QueryResponseCache} from 'relay-runtime'
import api from 'services/api'
import {AxiosRequestConfig} from 'axios'
import createSubscriptionHandler from './subscriptions'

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
  return api('http://localhost:4000/graphql', config)
    .then((response) => response.data)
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
