import React from 'react'
import {ActivityIndicator} from 'react-native'
import {BottomCard, Query, Small, Text} from 'components'
import {useRoute} from '@react-navigation/native'
import {graphql} from 'react-relay'
import styled from 'styled-components/native'
import Purchase from '../components/Purchase'

const PURCHASE_QUERY = graphql`
  query PurchaseScreenQuery($listingId: ID!) {
    listing: node(id: $listingId) {
      ...Purchase_listing
    }
  }
`

const PurchaseScreen = () => {
  const {params: {listingId = '', listing = {}} = {}} = useRoute<any>()
  console.log(listingId)

  return (
    <Container>
      <BottomCard>
        <Content>
          <Query query={PURCHASE_QUERY} variables={{listingId}}>
            {({props, error}) => {
              console.log(props)
              if (props && props.listing) {
                return <Purchase listing={props.listing} />
              } else if (!props && error) {
                return <Text>{error.message}</Text>
              }

              return (
                <LoadingContainer>
                  <ActivityIndicator size="large" />
                  <LoadingMessage>
                    Fetching {listing?.title || 'product'}
                  </LoadingMessage>
                </LoadingContainer>
              )
            }}
          </Query>
        </Content>
      </BottomCard>
    </Container>
  )
}

const Container = styled.View`
  height: ${({theme}) => theme.screenHeight}px;
  justify-content: flex-end;
  background-color: transparent;
`

const LoadingContainer = styled.View`
  height: 100%;
  justify-content: center;
  align-items: center;
  background-color: ${({theme}) => theme.background};
`

const LoadingMessage = styled(Small)`
  color: grey;
  margin-top: 15px;
`

const Content = styled.View`
  width: 100%;
  height: auto;
`

export default PurchaseScreen
