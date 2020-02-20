import React from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import {ListingCard_listing} from 'generated/ListingCard_listing.graphql'
import {TouchableOpacity} from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import {ProgressiveImage} from 'components/media'
import {Body, Small} from 'components/typography'
import {formatMoney} from 'utils/money'
import {HStack} from 'components/layout'

interface ListingCardProps {
  onPress?: () => void
  listing: ListingCard_listing
  style?: any
  imageHeight?: number
}

const ListingCard = ({
  listing,
  onPress,
  style,
  imageHeight,
}: ListingCardProps) => {
  const uri = listing.media && listing.media[0] && listing.media[0].url
  const thumbnailUri =
    listing.thumbnails && listing.thumbnails[0] && listing.thumbnails[0].url
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <Card style={style}>
        <ImageContainer height={imageHeight}>
          <Image resizeMode="cover" uri={uri} thumbnailUri={thumbnailUri} />
        </ImageContainer>
        <Details>
          <Title>{listing.title}</Title>
          <HStack>
            {listing.priceVaries && <PriceFrom>from</PriceFrom>}
            <Price>{formatMoney(listing.price, listing.currency)}</Price>
            {listing.compareAtPrice ? (
              <Price>
                {formatMoney(listing.compareAtPrice, listing.currency)}
              </Price>
            ) : null}
          </HStack>
        </Details>
      </Card>
    </TouchableOpacity>
  )
}

const Card = styled.View`
  padding-top: 15px;
  padding-bottom: 15px;
  padding-left: 10px;
  padding-right: 10px;
  width: ${({theme}) => theme.screenWidth / 2}px;
`

const ImageContainer = styled.View<any>`
  height: ${({height = 200}) => height}px;
  position: relative;
`
const Image = styled(ProgressiveImage)`
  height: 100%;
  width: 100%;
  border-radius: 5px;
`

const Details = styled.View`
  margin-top: 10px;
`

const Title = styled(Body)`
  font-size: 15px;
  line-height: 19px;
  margin-bottom: 5px;
  font-family: ${({theme}) => theme.fonts.medium};
`

const Price = styled(Body)`
  font-size: 14px;
  line-height: 19px;
  margin-bottom: 5px;
  font-family: ${({theme}) => theme.fonts.medium};
  color: grey;
`

const PriceFrom = styled(Price)`
  font-size: 14px;
  margin-right: 2px;
  color: grey;
`

export default createFragmentContainer(ListingCard, {
  listing: graphql`
    fragment ListingCard_listing on Listing {
      id
      media {
        url
      }
      thumbnails: media(variant: small) {
        url
      }
      title
      price
      compareAtPrice
      priceVaries
      currency
    }
  `,
})
