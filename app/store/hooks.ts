import {useCallback} from 'react'
import {RelayPaginationProp} from 'react-relay'

export function useFetchMore(relay: RelayPaginationProp) {
  return useCallback(() => {
    if (!relay.hasMore() || relay.isLoading()) {
      return
    }

    relay.loadMore(
      10, // Fetch the next 10 feed items
      error => {
        console.log(error)
      },
    )
  }, [relay])
}
