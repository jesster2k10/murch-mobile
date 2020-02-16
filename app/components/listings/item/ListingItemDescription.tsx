import React, {useState} from 'react'
import {ListingItem_listing} from 'generated/ListingItem_listing.graphql'
import styled from 'styled-components/native'
import {Bold, Body} from 'components/typography'
import {titleCase, truncate} from 'utils/strings'
import {formatMoney} from 'utils/money'
import {rfs} from 'utils/rfs'

interface ListingItemDescriptionProps {
  listing: ListingItem_listing
}

const TRUNCATE_LENGTH = 100

const ListingItemDescription = ({listing}: ListingItemDescriptionProps) => {
  const [expanded, setExpanded] = useState(false)
  const format = (amount: number) => formatMoney(amount, listing.currency)
  const toggleExpansion = () => setExpanded(!expanded)
  return (
    <DescriptionContainer>
      <Title>{titleCase(listing.title)}</Title>
      <PriceContainer>
        {!listing.priceVaries && <PriceVaries>from</PriceVaries>}
        <Price>{format(listing.price)}</Price>
        {listing.compareAtPrice ? (
          <CompareAtPrice>{format(listing.compareAtPrice)}</CompareAtPrice>
        ) : null}
      </PriceContainer>
      <Description>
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
  font-size: ${rfs(16)};
`

const PriceContainer = styled.View`
  flex-direction: row;
  margin-bottom: 5px;
`

const Price = styled(Body)`
  font-size: ${rfs(15)};
`

const PriceVaries = styled(Body)`
  margin-right: 5px;
`

const CompareAtPrice = styled(Price)`
  text-decoration: line-through;
  margin-left: 5px;
`

const Username = styled(Body)`
  font-family: ${({theme}) => theme.fonts.medium};
`

const Description = styled(Body)``

const ReadMore = styled(Body)``

export default ListingItemDescription
