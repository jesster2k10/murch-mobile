import createHandler from 'graphql-ruby-client/dist/subscriptions/createHandler'
import ActionCable from 'react-native-action-cable-jwt'
import {FetchFunction, SubscribeFunction} from 'relay-runtime'
import authService from 'services/auth'

const wsUri = 'ws://localhost:3000/cable'
const actionCableJwt = ActionCable.createConnection({
  tokenCallback: () => authService.fetchAccessToken(),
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
