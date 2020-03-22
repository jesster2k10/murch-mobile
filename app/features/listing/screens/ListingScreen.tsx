import React, {useEffect} from 'react'
import {ActivityIndicator} from 'react-native'
import {graphql} from 'react-relay'
import {Container, Query, Fade, ErrorState} from 'components'
import {useRoute, useNavigation} from '@react-navigation/native'
import styled from 'styled-components/native'
import DetailListing from '../components/detail/DetailListing'

const LISTING_QUERY = graphql`
  query ListingScreenQuery($listingId: ID!) {
    node(id: $listingId) {
      ... on Listing {
        ...DetailListing_listing
      }
    }

    viewer {
      id
    }
  }
`

const ListingScreen = () => {
  // @ts-ignore
  const {params: {listing, listingId} = {}} = useRoute()
  const {setOptions} = useNavigation()

  useEffect(() => {
    setOptions({title: listing?.title})
  }, [])

  return (
    <Container>
      <Query query={LISTING_QUERY} variables={{listingId}}>
        {({props, error, retry}) => {
          const loading = !error && !props
          return (
            <>
              <LoadingContainer visible={loading} direction="cross">
                <ActivityIndicator />
              </LoadingContainer>
              {!loading && props && props.node && (
                <DetailListing
                  retry={retry}
                  listing={props.node}
                  viewer={props.viewer}
                />
              )}
              {error && !props && (
                <ErrorState message={error.message} retry={retry} />
              )}
            </>
          )
        }}
      </Query>
    </Container>
  )
}

const LoadingContainer = styled(Fade)`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  justify-content: center;
  align-items: center;
`

export default ListingScreen
