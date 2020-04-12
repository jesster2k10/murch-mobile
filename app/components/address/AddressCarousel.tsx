import React from 'react'
import {ListRenderItemInfo} from 'react-native'
import {AddressRow_address} from 'generated/AddressRow_address.graphql'
import {List, ListProps} from 'components/lists'
import AddressRow from './AddressRow'

type AddressCarouselProps = {
  addresses: (AddressRow_address | null)[]
} & Omit<ListProps<AddressRow_address>, 'data' | 'connection' | 'renderItem'>

const AddressCarousel = ({addresses, ...props}: AddressCarouselProps) => {
  const renderItem = ({item}: ListRenderItemInfo<any>) => (
    <AddressRow address={item} />
  )
  return (
    <List
      {...props}
      data={addresses}
      renderItem={renderItem}
      horizontal
      pagingEnabled
    />
  )
}

export default AddressCarousel
