import React from 'react'
import styled from 'styled-components/native'
import {ListRenderItemInfo} from 'react-native'
import {ListingActions} from 'navigation/actions'

import {List} from '../../lists/List'
import {Text} from '../../typography'
import {Button} from '../../buttons'
import ListingCard from './ListingCard'
import ListingCarouselLoader from './ListingCarouselLoader'

interface ListingCarouselProps {
  listings: any[] | null | undefined
  title?: string
  style?: object
  viewer?: any
  loading?: boolean
  hasMore?: boolean
  onMore?: () => void
}

const ListingCarousel = ({
  listings,
  title,
  style,
  viewer = null,
  loading,
  hasMore = true,
  onMore,
}: ListingCarouselProps) => {
  const renderItem = ({item}: ListRenderItemInfo<any>) => (
    <ListingCard
      listing={item}
      onPress={ListingActions.pushToListing}
      viewer={viewer}
    />
  )

  return (
    <Container style={style}>
      {title ? (
        <Header>
          <Title>{title}</Title>
          {hasMore && !loading && <Button onPress={onMore}>View More</Button>}
        </Header>
      ) : null}
      {loading ? (
        <ListingCarouselLoader />
      ) : (
        <Carousel
          horizontal
          showsHorizontalScrollIndicator={false}
          data={listings}
          renderItem={renderItem}
        />
      )}
    </Container>
  )
}

const Container = styled.View`
  padding-top: 15px;
  padding-bottom: 15px;
`

const Header = styled.View`
  flex-direction: row;
  justify-content: space-between;
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  align-items: center;
`

const Title = styled(Text)`
  font-family: ${({theme}) => theme.fonts.medium};
`

const Carousel = styled(List)``

export default ListingCarousel
