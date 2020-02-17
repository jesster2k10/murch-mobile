import React from 'react'
import {TouchableOpacity} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {ProgressiveImage} from 'components/media'
import styled from 'styled-components/native'
import {ListingGridItem_listing} from 'generated/ListingGridItem_listing.graphql'
import FastImage from 'react-native-fast-image'
import {metrics} from 'theme'

interface ListingGridItemProps {
  listing: ListingGridItem_listing
  size?: number
}

const ONE_THIRD = metrics.screenWidth / 3

const ListingGridItem = ({listing, size = ONE_THIRD}: ListingGridItemProps) => {
  return (
    <TouchableOpacity activeOpacity={0.8}>
      <Brick
        resizeMode={FastImage.resizeMode.cover}
        uri={listing.media[0].url}
        thumbnailUri={listing.thumbnails[0].url}
        style={{width: size, height: size}}
      />
    </TouchableOpacity>
  )
}

const Brick = styled(ProgressiveImage)`
  width: ${ONE_THIRD};
  height: ${ONE_THIRD};
  background-color: grey;
`

export default createFragmentContainer(ListingGridItem, {
  listing: graphql`
    fragment ListingGridItem_listing on Listing {
      media(variant: large) {
        url
      }
      thumbnails: media(variant: small) {
        url
      }
    }
  `,
})
