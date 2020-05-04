import React, {useState} from 'react'
import {ListingItemDescription_listing} from 'generated/ListingItemDescription_listing.graphql'
import styled from 'styled-components/native'
import {TouchableOpacity} from 'react-native'
import {Body} from 'components/typography'
import {titleCase, truncate, parsePatterns} from 'utils/strings'
import {rfs} from 'theme/rfs'
import ParsedText from 'react-native-parsed-text'
import {fonts} from 'theme'
import {ListingActions} from 'navigation/actions'
import {createFragmentContainer, graphql} from 'react-relay'

interface ListingItemDescriptionProps {
  listing: ListingItemDescription_listing
}

const TRUNCATE_LENGTH = 100

const ListingItemDescription = ({listing}: ListingItemDescriptionProps) => {
  const [expanded, setExpanded] = useState(false)
  const toggleExpansion = () => setExpanded(!expanded)
  const parse = parsePatterns(undefined, fonts.small)
  return (
    <DescriptionContainer>
      <TouchableOpacity onPress={() => ListingActions.goToListing(listing)}>
        <Title>{titleCase(listing.title)}</Title>
      </TouchableOpacity>
      <PriceContainer>
        {!listing.priceVaries && <PriceVaries>from</PriceVaries>}
        <Price>{listing.price?.formatted}</Price>
        {!listing.compareAtPrice.free ? (
          <CompareAtPrice>{listing.compareAtPrice.formatted}</CompareAtPrice>
        ) : null}
      </PriceContainer>
      <Description parse={parse}>
        <Username>{`${listing.user.username} `}</Username>
        {expanded
          ? listing.description
          : truncate(listing.description, TRUNCATE_LENGTH)}
        {listing.description.length > TRUNCATE_LENGTH ? (
          <ReadMore onPress={toggleExpansion}>
            {'  '}
            {!expanded ? 'more' : 'less'}
          </ReadMore>
        ) : null}
      </Description>
    </DescriptionContainer>
  )
}

const DescriptionContainer = styled.View`
  padding: ${({theme}) => theme.containerPadding}px;
`

const Title = styled(Body)`
  font-family: ${({theme}) => theme.fonts.medium};
  margin-bottom: 10px;
  font-size: ${rfs(16)}px;
`

const PriceContainer = styled.View`
  flex-direction: row;
  margin-bottom: 5px;
`

const Price = styled(Body)`
  font-size: ${rfs(15)}px;
`

const PriceVaries = styled(Body)`
  margin-right: 5px;
`

const CompareAtPrice = styled(Price)`
  text-decoration: line-through;
  margin-left: 5px;
`

const Username = styled(ParsedText)`
  font-family: ${({theme}) => theme.fonts.medium};
`

const Description = styled(ParsedText)`
  ${({theme}) => theme.fontStyles.paragraph};
`

const ReadMore = styled(Body)`
  font-family: ${({theme}) => theme.fonts.bold};
`

export default createFragmentContainer(ListingItemDescription, {
  listing: graphql`
    fragment ListingItemDescription_listing on Listing {
      id
      title
      price {
        cents
        formatted
        free
      }
      compareAtPrice {
        cents
        formatted
        free
      }
      priceVaries
      currency
      description
      user {
        id
        username
      }
    }
  `,
})
