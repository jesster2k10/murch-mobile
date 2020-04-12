import React from 'react'
import {
  createFragmentContainer,
  graphql,
} from 'react-relay'
import {AddressPickerList_viewer} from 'generated/AddressPickerList_viewer.graphql'
import {List, AddressRow} from 'components'
import {useFetchMore} from 'relay/hooks'
import isEmpty from 'lodash/isEmpty'

interface AddressPickerListProps {
  viewer?: AddressPickerList_viewer
  loading: boolean
  error?: any
  retry: any
}

const AddressPickerList = ({
  viewer,
  loading,
  error,
  retry,
}: AddressPickerListProps) => {
  const addresses = viewer?.addresses?.edges
    ?.map(edge => edge?.node)
    .filter(node => !isEmpty(node))
  const renderItem = ({item}: any) => <AddressRow address={item} showActions={false} />

  return (
    <List
      data={addresses}
      renderItem={renderItem}
      retry={retry}
      error={error}
      loading={loading}
    />
  )
}

export default createFragmentContainer(
  AddressPickerList,
  {
    viewer: graphql`
      fragment AddressPickerList_viewer on User {
        addresses(first: 10000) {
          edges {
            node {
              ...AddressRow_address
            }
          }
        }
      }
    `,
  }
)
