import {RecordSource, Store, Environment} from 'react-relay-offline'
import network from './network'

const environment = new Environment({
  network,
  store: new Store(new RecordSource()),
})

export default environment
