import createHandler from 'graphql-ruby-client/dist/subscriptions/createHandler'
import ActionCable from 'react-native-action-cable-jwt'
import {FetchFunction, SubscribeFunction} from 'relay-runtime'
import {getAuthHeaders} from './auth'

const wsUri = 'ws://localhost:3000/cable'
const actionCableJwt = ActionCable.createConnection({
  tokenCallback: async () => {
    const authHeaders = await getAuthHeaders()
    return JSON.stringify(authHeaders)
  },
})
const cable = actionCableJwt.createConsumer(wsUri)
const createSubscriptionHandler = (
  fetchOperation: FetchFunction,
): SubscribeFunction => {
  return createHandler({
    cable,
    fetchOperation,
  }) as any
}

export default createSubscriptionHandler
