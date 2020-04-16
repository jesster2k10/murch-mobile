import React from 'react'
import {ListRenderItemInfo} from 'react-native'
import {List, ListProps} from 'components/lists'
import ListingCard from '../card/ListingCard'
import ListingGridItem from './ListingGridItem'
import ListingGridLoader from './ListingGridLoader'

type ListingGridProps = {
  listings?: any
  loading?: boolean
  error?: any
  onPress: (listing: any) => void
  display?: 'image' | 'card'
  retry?: () => void
  emptyStateMessage?: string
  emptyStateIcon?: string
  viewer?: any | null
} & ListProps<any>

const ListingGrid = ({
  display = 'image',
  listings,
  loading,
  error,
  retry,
  emptyStateMessage = 'No listings yet',
  emptyStateIcon = 'user',
  onPress,
  viewer = null,
  ...props
}: ListingGridProps) => {
  const renderItem = ({item}: ListRenderItemInfo<any>) => {
    if (display === 'image') {
      return <ListingGridItem onPress={() => onPress(item)} listing={item} />
    }

    return (
      <ListingCard
        onPress={() => onPress(item)}
        key={item.id}
        listing={item}
        viewer={viewer}
      />
    )
  }

  return (
    <List
      {...props}
      numColumns={display === 'image' ? 3 : 2}
      renderItem={renderItem}
      data={listings}
      loading={loading}
      error={error}
      retry={retry}
      emptyStateMessage={emptyStateMessage}
      emptyStateIcon={emptyStateIcon}
      Loader={ListingGridLoader}
    />
  )
}

export default ListingGrid
