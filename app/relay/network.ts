import {Network, FetchFunction, QueryResponseCache} from 'relay-runtime'
import isEmpty from 'lodash/isEmpty'
import api from 'store/api'
import createSubscriptionHandler from './subscriptions'
import {getAuthHeaders, setHeadersFromResponse} from '../store/auth'

const oneMinute = 60 * 1000
const cache = new QueryResponseCache({size: 250, ttl: oneMinute})

const fetchQuery: FetchFunction = async (operation, variables, cacheConfig) => {
  const authHeaders = await getAuthHeaders()
  const queryID = operation.text
  const isMutation = operation.operationKind === 'mutation'
  const isQuery = operation.operationKind === 'query'
  const forceFetch = cacheConfig && cacheConfig.force
  const fromCache = cache.get(queryID!, variables)
  if (isQuery && fromCache !== null && !forceFetch) {
    return fromCache
  }

  // Otherwise, fetch data from server
  return api('http://172.20.10.2:3000/graphql', {
    method: 'POST',
    data: {
      query: operation.text,
      variables,
    },
  })
    .then(setHeadersFromResponse(authHeaders))
    .then(json => {
      if (isQuery && json) {
        cache.set(queryID!, variables, json)
      }

      if (isMutation) {
        cache.clear()
      }
      return json
    })
    .catch(error => {
      console.log('Relay Error')
      console.log(error)
    })
}

const subscriptionHandler = createSubscriptionHandler(fetchQuery)

export default Network.create(fetchQuery, subscriptionHandler)
