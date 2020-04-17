import React from 'react'
import {TouchableOpacity} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {ProgressiveImage} from 'components/media'
import styled from 'styled-components/native'
import {ListingGridItem_listing} from 'generated/ListingGridItem_listing.graphql'
import FastImage from 'react-native-fast-image'
import {metrics} from 'theme'
import {useColorScheme} from 'react-native-appearance'

interface ListingGridItemProps {
  listing: ListingGridItem_listing
  size?: number
  onPress?: (listing: ListingGridItem_listing) => void
}

const ONE_THIRD = metrics.screenWidth / 3

const ListingGridItem = ({
  listing,
  size = ONE_THIRD,
  onPress,
}: ListingGridItemProps) => {
  const scheme = useColorScheme()
  const media = listing?.media[0]
  const thumbnails = listing?.thumbnails[0]
  const handlePress = () => {
    if (!onPress) return
    onPress(listing)
  }
  const backgroundColor = scheme === 'dark' ? 'rgb(28, 28, 28)' : 'lightgrey'
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={handlePress}>
      <Brick
        resizeMode={FastImage.resizeMode.cover}
        uri={media?.url}
        thumbnailUri={thumbnails?.url}
        style={{width: size, height: size, backgroundColor}}
      />
    </TouchableOpacity>
  )
}

const Brick = styled(ProgressiveImage)`
  width: ${ONE_THIRD};
  height: ${ONE_THIRD};
`

export default createFragmentContainer(ListingGridItem, {
  listing: graphql`
    fragment ListingGridItem_listing on Listing {
      id
      media(variant: large) {
        url
      }
      thumbnails: media(variant: small) {
        url
      }
    }
  `,
})
