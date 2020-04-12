import React, { useCallback } from 'react'
import {
  createFragmentContainer,
  graphql,
} from 'react-relay'
import {AddressPickerList_viewer} from 'generated/AddressPickerList_viewer.graphql'
import {List, AddressRow} from 'components'
import {useFetchMore} from 'relay/hooks'
import isEmpty from 'lodash/isEmpty'
import { useSelector, useDispatch } from 'react-redux'
import selectors from '../store/selectors'
import { AddressRow_address } from 'generated/AddressRow_address.graphql'
import actions from '../store/actions'

interface AddressPickerListProps {
  viewer?: AddressPickerList_viewer
  loading: boolean
  error?: any
  retry: any
  destination: 'checkout'
}

const AddressPickerList = ({
  viewer,
  loading,
  error,
  retry,
  destination,
}: AddressPickerListProps) => {
  const selected = useSelector(selectors.picker.selected(destination))
  const dispatch = useDispatch()
  const addresses = viewer?.addresses?.edges
    ?.map(edge => edge?.node)
    .filter(node => !isEmpty(node))

  const handleSelect = useCallback((address: AddressRow_address, selected: boolean) => {
    if (selected) {
      dispatch(actions.picker.selectAddress({destination, address}))
    } else {
      dispatch(actions.picker.clearSelection({destination}))
    }
  }, [dispatch])

  const renderItem = ({item}: any) => {
    return <AddressRow selected={selected} onSelect={handleSelect} address={item} showActions={false} />
  }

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
              id
              ...AddressRow_address
            }
          }
        }
      }
    `,
  }
)
