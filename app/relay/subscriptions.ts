import createHandler from 'graphql-ruby-client/dist/subscriptions/createHandler'
import ActionCable from 'react-native-action-cable-jwt'
import {FetchFunction, SubscribeFunction} from 'relay-runtime'
import {getAuthHeaders} from '../store/auth'

const wsUri = 'ws://localhost:3000/cable'
const actionCableJwt = ActionCable.createConnection({
  tokenCallback: async () => {
    const headers = await getAuthHeaders()
    return JSON.stringify(headers)
  },
})
const cable = actionCableJwt.createConsumer(wsUri)
const createSubscriptionHandler = (
  fetchOperation?: FetchFunction,
): SubscribeFunction => {
  return createHandler({
    cable,
    fetchOperation,
  }) as SubscribeFunction
}

export default createSubscriptionHandler
