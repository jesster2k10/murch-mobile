import {useCallback, useState} from 'react'
import {RelayPaginationProp} from 'react-relay'

export function useFetchMore(
  relay: RelayPaginationProp,
): [() => void, boolean] {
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
