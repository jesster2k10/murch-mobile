import {Network, FetchFunction, QueryResponseCache} from 'relay-runtime'
import createSubscriptionHandler from './subscriptions'
import api from './api'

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

  return api('http://172.20.10.4:3000/graphql', {
    method: 'POST',
    data: {
      query: operation.text,
      variables,
    },
  })
    .then(response => response.data)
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
