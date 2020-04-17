import React from 'react'
import {TouchableOpacity} from 'react-native'
import {Body, TagCollection, Uppercase} from 'components'
import {titleCase} from 'utils/strings'
import {rfs} from 'utils/rfs'
import {formatMoney} from 'utils/money'
import styled from 'styled-components/native'
import {ListingActions} from 'navigation/actions'
import {createFragmentContainer, graphql} from 'react-relay'
import {DetailListingDescription_listing} from 'generated/DetailListingDescription_listing.graphql'
import {useColorScheme} from 'react-native-appearance'

interface DetailListingDescription {
  listing: DetailListingDescription_listing
}

const DetailListingDescription = ({listing}: DetailListingDescription) => {
  const format = (amount: number) => formatMoney(amount, listing.currency)
  const scheme = useColorScheme()
  const theme = scheme === 'dark' ? 'monochrome-bordered' : 'monochrome'
  return (
    <Details>
      {listing.brand && (
        <TouchableOpacity activeOpacity={0.8}>
          <Brand>{listing.brand.name}</Brand>
        </TouchableOpacity>
      )}
      <Title>{titleCase(listing.title)}</Title>
      {listing.categories && (
        <TagCollection
          tags={listing.categories}
          titleExtractor={(category) => category.name}
          keyExtractor={(category) => category.id}
          onTagPress={ListingActions.goToCategory}
          theme={theme}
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
  margin-bottom: 10px;
`
const Description = styled(Body)`
  margin-top: 5px;
  line-height: ${rfs(18)};
  font-size: ${rfs(12)};
`

const PriceContainer = styled.View`
  flex-direction: row;
  margin-bottom: 5px;
  margin-top: 15px;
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

const Brand = styled(Uppercase)`
  margin-bottom: 5px;
`

export default createFragmentContainer(DetailListingDescription, {
  listing: graphql`
    fragment DetailListingDescription_listing on Listing {
      id
      title
      brand {
        id
        name
      }
      categories {
        id
        name
      }
      price
      currency
      compareAtPrice
      priceVaries
      description
      createdAt
      tags
    }
  `,
})
