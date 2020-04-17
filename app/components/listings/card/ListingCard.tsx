import React from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import {TouchableOpacity} from 'react-native'
import {ListingCard_listing} from 'generated/ListingCard_listing.graphql'
import {ListingCard_viewer} from 'generated/ListingCard_viewer.graphql'
import {LikeButton} from 'components/buttons/LikeButton'
import styled from 'styled-components/native'
import {ProgressiveImage} from 'components/media'
import {Body, Small} from 'components/typography'
import {formatMoney} from 'utils/money'
import {HStack} from 'components/layout'
import moment from 'moment'
import {rfs} from 'utils/rfs'
import {LikeListingMutation} from 'mutations'
import {IconButton} from 'components/buttons'
import {ListingActions} from 'navigation/actions'

interface ListingCardProps {
  onPress?: (listing: ListingCard_listing) => void
  listing: ListingCard_listing
  viewer?: ListingCard_viewer | null
  style?: any
  imageHeight?: number
}

const ListingCard = ({
  listing,
  onPress,
  style,
  imageHeight,
  viewer = null,
}: ListingCardProps) => {
  const uri = listing.media && listing.media[0] && listing.media[0].url
  const thumbnailUri =
    listing.thumbnails && listing.thumbnails[0] && listing.thumbnails[0].url
  const updatedAt = listing.updatedAt as string
  const likeListing = LikeListingMutation.useCommit(listing)
  const isCurrentUser = listing.user.id === viewer?.id
  const handlePress = () => {
    if (!onPress) return
    onPress(listing)
  }

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.9}>
      <Card style={style}>
        <ImageContainer height={imageHeight}>
          <Image resizeMode="cover" uri={uri} thumbnailUri={thumbnailUri} />
        </ImageContainer>
        <Details>
          <DateContainer>
            <Date>about {moment(updatedAt).fromNow()}</Date>
          </DateContainer>
          <Title>{listing.title}</Title>
          <PriceContainer>
            <HStack>
              {listing.priceVaries && <PriceFrom>from</PriceFrom>}
              <Price>{formatMoney(listing.price, listing.currency)}</Price>
              {listing.compareAtPrice ? (
                <Price>
                  {formatMoney(listing.compareAtPrice, listing.currency)}
                </Price>
              ) : null}
            </HStack>
            {!isCurrentUser ? (
              <LikeButton
                liked={listing.liked}
                onLike={likeListing}
                size={rfs(10)}
              />
            ) : (
              <IconButton
                icon="edit-2"
                type="feather"
                size={rfs(10)}
                onPress={() => ListingActions.goToEdit(listing)}
              />
            )}
          </PriceContainer>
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
  background-color: ${({theme}) => theme.background};
`

const ImageContainer = styled.View<any>`
  height: ${({height = 200}) => height}px;
  position: relative;
  background-color: ${({theme}) => theme.background};
`
const Image = styled(ProgressiveImage)`
  height: 100%;
  width: 100%;
  background-color: ${({theme}) => theme.blankColor};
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
`

const PriceFrom = styled(Price)`
  font-size: 14px;
  margin-right: 2px;
`

const DateContainer = styled.View`
  margin-bottom: 6.5px;
  border-bottom-width: 0.5px;
  border-bottom-color: ${({theme}) => theme.borderColor};
`

const Date = styled(Small)`
  color: gray;
  font-size: ${({theme}) => theme.rfs(9)};
  margin-top: -3.5px;
  width: 100%;
  padding-bottom: 5px;
`

const PriceContainer = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-top: 5px;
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
      updatedAt
      liked
      user {
        id
      }
    }
  `,
  viewer: graphql`
    fragment ListingCard_viewer on User {
      id
    }
  `,
})
