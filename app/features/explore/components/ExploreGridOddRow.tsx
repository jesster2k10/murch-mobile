import React from 'react'
import {View, StyleSheet} from 'react-native'
import {metrics} from 'theme'
import {ListingGridItem} from 'components'
import {ListingActions} from 'navigation/actions'
import ExploreGridEvenRow from './ExploreGridEvenRow'

interface ExploreGridOddRowProps {
  listings: any[]
  position?: 'left' | 'right'
}

const itemWidth = metrics.screenWidth * (1 / 3)

const ExploreGridOddRow: React.FC<ExploreGridOddRowProps> = ({
  listings,
  position,
}) => {
  if (listings.length !== 3) {
    return <ExploreGridEvenRow listings={listings} />
  }

  const firstTwoItems = listings.slice(0, 2)
  const lastItem = listings[listings.length - 1]
  return (
    <View style={styles.container}>
      {position === 'left' && (
        <View style={styles.featuredItem}>
          <ListingGridItem
            key={`${lastItem.id}--odd_left`}
            listing={lastItem}
            size={itemWidth * 2}
            onPress={() => ListingActions.goToListing(lastItem)}
          />
        </View>
      )}
      <View style={styles.items}>
        {firstTwoItems.map(item => (
          <ListingGridItem
            key={`${item.__id}--odd`}
            listing={item}
            size={itemWidth}
            onPress={() => ListingActions.goToListing(item)}
          />
        ))}
      </View>
      {position === 'right' && (
        <View style={styles.featuredItem}>
          <ListingGridItem
            key={`${lastItem.id}--odd_right`}
            listing={lastItem}
            size={itemWidth * 2}
            onPress={() => ListingActions.goToListing(lastItem)}
          />
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  items: {
    flexDirection: 'column',
  },
  item: {
    width: itemWidth,
    height: itemWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredItem: {
    width: itemWidth * 2,
    height: itemWidth * 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
})

export default ExploreGridOddRow
