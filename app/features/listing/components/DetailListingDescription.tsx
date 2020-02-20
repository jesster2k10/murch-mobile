import React from 'react'
import {DetailListing_listing} from 'generated/DetailListing_listing.graphql'
import {Uppercase, Body, TagCollection} from 'components'
import {titleCase} from 'utils/strings'
import {rfs} from 'utils/rfs'
import {formatMoney} from 'utils/money'
import styled from 'styled-components/native'
import {ListingActions} from 'navigation/actions'

interface DetailListingDescription {
  listing: DetailListing_listing
}

const DetailListingDescription = ({listing}: DetailListingDescription) => {
  const primaryCategory = listing.categories && listing.categories[0]
  const format = (amount: number) => formatMoney(amount, listing.currency)
  return (
    <Details>
      {primaryCategory && <Uppercase>{primaryCategory.name}</Uppercase>}
      <Title>{titleCase(listing.title)}</Title>
      {listing.categories && (
        <TagCollection
          tags={listing.categories}
          titleExtractor={category => category.name}
          keyExtractor={category => category.id}
          onTagPress={ListingActions.pushToExplorePage}
          theme="monochrome"
        />
      )}
      <PriceContainer>
        {!listing.priceVaries && <PriceVaries>from</PriceVaries>}
        <Price>{format(listing.price)}</Price>
        {listing.compareAtPrice ? (
          <CompareAtPrice>{format(listing.compareAtPrice)}</CompareAtPrice>
        ) : null}
      </PriceContainer>
      <Description>{listing.description}</Description>
    </Details>
  )
}

const Details = styled.View`
  flex-direction: column;
  margin-left: ${({theme}) => theme.containerPadding};
  margin-right: ${({theme}) => theme.containerPadding};
  margin-top: ${({theme}) => theme.containerPadding};
`

const Title = styled(Body)`
  font-size: 24;
  font-weight: 600;
  line-height: ${rfs(23)};
  margin-top: 10px;
  margin-bottom: 5px;
`
const Description = styled(Body)`
  margin-top: 5px;
  line-height: ${rfs(18)};
  font-size: ${rfs(12)};
`

const PriceContainer = styled.View`
  flex-direction: row;
  margin-bottom: 5px;
  margin-top: 5px;
`
const PriceVaries = styled(Body)`
  margin-right: 5px;
`

const Price = styled(Body)`
  font-size: ${rfs(16)};
  font-weight: 600;
  width: auto;
  flex-grow: 0;
  flex-shrink: 1;
  align-self: flex-start;
  margin-bottom: 10px;
`

const CompareAtPrice = styled(Price)`
  text-decoration: line-through;
  margin-left: 5px;
`

export default DetailListingDescription
