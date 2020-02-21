import {RecordSource, Store, Environment} from 'relay-runtime'
import {useFetchMore} from './hooks'
import network from './network'

const environment = new Environment({
  network,
  store: new Store(new RecordSource()),
})

export {environment, useFetchMore}
