import React from 'react'
import {View, Text} from 'react-native'
import {
  createPaginationContainer,
  graphql,
  RelayPaginationProp,
} from 'react-relay'
import {AddressList_viewer} from 'generated/AddressList_viewer.graphql'
import {List} from 'components'
import {useFetchMore} from 'store/hooks'
import isEmpty from 'lodash/isEmpty'
import AddressRow from './AddressRow'

interface AddressListProps {
  viewer?: AddressList_viewer
  relay: RelayPaginationProp
  loading: boolean
  error?: any
  retry: any
}

const AddressList = ({
  viewer,
  relay,
  loading,
  error,
  retry,
}: AddressListProps) => {
  const [fetchMore, fetchMoreLoading] = useFetchMore(relay)
  const addresses = viewer?.addresses?.edges
    ?.map(edge => edge?.node)
    .filter(node => !isEmpty(node))
  const renderItem = ({item}: any) => <AddressRow address={item} />

  return (
    <List
      data={addresses}
      renderItem={renderItem}
      retry={retry}
      error={error}
      loading={loading}
      fetchMore={fetchMore}
      fetchMoreLoading={fetchMoreLoading}
    />
  )
}

export default createPaginationContainer(
  AddressList,
  {
    viewer: graphql`
      fragment AddressList_viewer on User
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 10}
          cursor: {type: "String"}
        ) {
        addresses(first: $count, after: $cursor)
          @connection(key: "AddressList_addresses") {
          edges {
            node {
              ...AddressRow_address
            }
          }
        }
      }
    `,
  },
  {
    getVariables: (_, {count, cursor}) => ({count, cursor}),
    query: graphql`
      query AddressListPaginationQuery($count: Int!, $cursor: String) {
        viewer {
          ...AddressList_viewer @arguments(count: $count, cursor: $cursor)
        }
      }
    `,
  },
)
