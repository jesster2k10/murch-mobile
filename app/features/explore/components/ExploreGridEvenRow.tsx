import React from 'react'
import {View, StyleSheet} from 'react-native'
import {ListingGridItem} from 'components'
import {metrics} from 'theme'
import {ListingActions} from 'navigation/actions'

interface ExploreGridEvenRowProps {
  listings: any[]
}

const ExploreGridEvenRow: React.FC<ExploreGridEvenRowProps> = ({listings}) => {
  return (
    <View style={styles.container}>
      {listings.map(listing => (
        <ListingGridItem
          key={`${listing.__id}--even`}
          listing={listing}
          onPress={() => ListingActions.goToListing(listing)}
        />
      ))}
    </View>
  )
}

const itemWidth = metrics.screenWidth * (1 / 3)

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  item: {
    width: itemWidth,
    height: itemWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
})

export default ExploreGridEvenRow
