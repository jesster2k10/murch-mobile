import {Environment, Network, RecordSource, Store} from 'relay-runtime'
import {RelayPaginationProp} from 'react-relay'
import {useCallback, useState} from 'react'

async function fetchQuery(operation: any, variables: Record<string, any>) {
  const response = await fetch('http://localhost:3000/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: operation.text,
      variables,
    }),
  })
  return response.json()
}

const environment = new Environment({
  network: Network.create(fetchQuery),
  store: new Store(new RecordSource()),
})

function useFetchMore(relay: RelayPaginationProp): [() => void, boolean] {
  const [loading, setLoading] = useState(false)
  const fetchMore = useCallback(() => {
    if (!relay.hasMore() || relay.isLoading()) {
      return
    }
    setLoading(true)

    relay.loadMore(
      10, // Fetch the next 10 feed items
      error => {
        setLoading(false)
      },
    )
  }, [relay])
  return [fetchMore, loading]
}

export {environment, useFetchMore}
