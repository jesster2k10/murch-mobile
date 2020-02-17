import React from 'react'
import {ListRenderItemInfo} from 'react-native'
import {List, ListProps} from 'components/lists'
import ListingGridItem from './ListingGridItem'

type ListingGridProps = {
  listings?: any
  loading?: boolean
  error?: any
  onPress?: (listing: any) => void
  display?: 'image' | 'card'
  retry?: () => void
  emptyStateMessage?: string
  emptyStateIcon?: string
} & ListProps<any>

const ListingGrid = ({
  display = 'image',
  listings,
  loading,
  error,
  retry,
  emptyStateMessage = 'No listings yet',
  emptyStateIcon = 'user',
  ...props
}: ListingGridProps) => {
  const renderItem = ({item}: ListRenderItemInfo<any>) => {
    if (display === 'image') {
      return <ListingGridItem listing={item} />
    }
    // return (
    //   <ListingCard
    //     onPress={() => onListingPress(item)}
    //     key={item.id}
    //     listing={item as any}
    //     style={styles.card}
    //   />
    // )
    return null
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
    />
  )
}

export default ListingGrid
