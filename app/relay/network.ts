import {Network, FetchFunction, QueryResponseCache} from 'relay-runtime'
import isEmpty from 'lodash/isEmpty'
import createSubscriptionHandler from './subscriptions'
import {getAuthHeaders, setHeadersFromResponse} from '../store/auth'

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

  let headers = {}
  const authHeaders = await getAuthHeaders()
  if (!isEmpty(authHeaders)) {
    headers = {
      ...headers,
      ...authHeaders,
    }
  }

  // Otherwise, fetch data from server
  return fetch('http://172.20.10.2:3000/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    body: JSON.stringify({
      query: operation.text,
      variables,
    }),
  })
    .then(setHeadersFromResponse(authHeaders))
    .then(response => response.json())
    .then(json => {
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
