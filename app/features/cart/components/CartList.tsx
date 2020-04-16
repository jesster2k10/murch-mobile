import React from 'react'
import {createPaginationContainer, graphql} from 'react-relay'
import {useFetchMore} from 'relay/hooks'
import {List} from 'components'
import isEmpty from 'lodash/isEmpty'
import Icon from 'react-native-vector-icons/Feather'
import CartListItem from './CartListItem'

interface CartListProps {
  viewer?: CartList_viewer
  relay: RelayPaginationProp
  loading?: boolean
  error?: any
  retry?: any
}

const CartList = ({viewer, relay, loading, retry, error}: CartListProps) => {
  const [fetchMore, fetchMoreLoading] = useFetchMore(relay)
  const carts = viewer?.carts?.edges
    ?.map((edge) => edge?.node)
    .filter((node) => !isEmpty(node))
  const renderItem = ({item}: ListRenderItemInfo<any>) => (
    <CartListItem cart={item} />
  )

  return (
    <List
      data={carts}
      renderItem={renderItem}
      fetchMore={fetchMore}
      fetchMoreLoading={fetchMoreLoading}
      retry={retry}
      error={error}
      emptyStateIconVisible
      emptyStateIcon="shopping-bag"
      emptyStateTitle="Your Bag Is Empty"
      emptyStateMessage="You haven't added anything to your cart yet"
      emptyStateActionTitle="Explore"
      emptyStateActionIcon={<Icon name="search" />}
    />
  )
}

export default createPaginationContainer(
  CartList,
  {
    viewer: graphql`
      fragment CartList_viewer on User
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 10}
          cursor: {type: "String"}
        ) {
        carts(first: $count, after: $cursor)
          @connection(key: "CartList_carts") {
          edges {
            node {
              ...CartListItem_cart
            }
          }
        }
      }
    `,
  },
  {
    getVariables: (_, {count, cursor}) => ({count, cursor}),
    query: graphql`
      query CartListPaginationQuery($count: Int!, $cursor: String) {
        viewer {
          ...CartList_viewer @arguments(count: $count, cursor: $cursor)
        }
      }
    `,
  },
)
