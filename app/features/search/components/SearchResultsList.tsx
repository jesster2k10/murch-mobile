import React, {useState, useRef, useCallback} from 'react'
import {Animated, NativeSyntheticEvent, NativeScrollEvent} from 'react-native'
import {graphql, createRefetchContainer, RelayRefetchProp} from 'react-relay'
import {SearchResultsList_listings} from 'generated/SearchResultsList_listings.graphql'
import isEmpty from 'lodash/isEmpty'
import {ListingGrid} from 'components'
import {ListingActions} from 'navigation/actions'
import {useFetchMore} from 'store/hooks'
import FilterBar from './FilterBar'
import styled from 'styled-components/native'

interface SearchResultsListProps {
  listings?: SearchResultsList_listings
  loading?: boolean
  error?: any
  retry?: any
  relay: RelayRefetchProp
}

const SearchResultsList = ({
  listings,
  loading,
  error,
  retry,
  relay,
}: SearchResultsListProps) => {
  const data = listings?.listings?.results
  const [animation] = useState(new Animated.Value(1))
  const [headerVisible, setHeaderVisible] = useState(true)

  const scrollOffset = useRef(0)

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      // Check if the user is scrolling up or down by confronting the new scroll position with your own one
      const currentOffset = event.nativeEvent.contentOffset.y
      const direction =
        currentOffset > 0 && currentOffset > scrollOffset.current
          ? 'down'
          : 'up'

      const isActionButtonVisible = direction === 'up'
      if (isActionButtonVisible !== headerVisible) {
        Animated.timing(animation, {
          duration: 250,
          toValue: isActionButtonVisible ? 1 : 0,
        }).start(() => {
          setHeaderVisible(isActionButtonVisible)
        })
      }

      scrollOffset.current = currentOffset
    },
    [headerVisible],
  )

  const header = (
    <Header
      style={{
        transform: [
          {
            translateY: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [-50, 0],
            }),
          },
        ],
      }}>
      <FilterBar count={listings?.listings?.totalCount} />
    </Header>
  )
  return (
    <>
      {header}
      <Animated.View
        style={{
          marginTop: animation.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 50],
          }),
        }}>
        <ListingGrid
          listings={data}
          onPress={ListingActions.goToListing}
          loading={loading}
          error={error}
          onScroll={handleScroll}
          display="card"
        />
      </Animated.View>
    </>
  )
}

const Header = styled(Animated.View)`
  position: absolute;
  z-index: 1;
  background-color: white;
  width: 100%;
`

export default createRefetchContainer(
  SearchResultsList,
  {
    listings: graphql`
      fragment SearchResultsList_listings on Query
        @argumentDefinitions(
          limit: {type: "Int", defaultValue: 15}
          offset: {type: "Int", defaultValue: 0}
          where: {type: "ListingSearchInput"}
          query: {type: "String!"}
        ) {
        listings(limit: $limit, offset: $offset, where: $where, query: $query) {
          results {
            ...ListingCard_listing
          }

          futureOffset
          hasNextPage
          totalCount
        }
      }
    `,
  },
  graphql`
    query SearchResultsListRefetchQuery(
      $limit: Int
      $offset: Int
      $query: String!
      $where: ListingSearchInput
    ) {
      ...SearchResultsList_listings
        @arguments(limit: $limit, offset: $offset, where: $where, query: $query)
    }
  `,
)
