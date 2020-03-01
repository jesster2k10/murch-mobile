import {Network, FetchFunction} from 'relay-runtime'
import {getAuthHeaders, setAuthHeadersFromResponse} from './auth'
import isEmpty from 'lodash/isEmpty'
import createSubscriptionHandler from './subscriptions'

const fetchQuery: FetchFunction = async (operation, variables) => {
  const authHeaders = await getAuthHeaders()
  const headers: Record<string, any> = {
    'Content-type': 'application/json',
  }
  if (!isEmpty(authHeaders)) {
    headers['uid'] = authHeaders?.uid
    headers['client'] = authHeaders?.client
    headers['access-token'] = authHeaders?.accessToken
    headers['token-type'] = authHeaders?.tokenType
    headers['client'] = authHeaders?.client
  }

  return fetch('http://localhost:3000/graphql', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      query: operation.text,
      variables,
    }),
  })
    .then(setAuthHeadersFromResponse)
    .then(response => response.json())
}

const subscriptionHandler = createSubscriptionHandler(fetchQuery)

export default Network.create(fetchQuery, subscriptionHandler)
