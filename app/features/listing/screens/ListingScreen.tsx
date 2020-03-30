import React, {useEffect} from 'react'
import {graphql} from 'react-relay'
import {Container, Query, ErrorState} from 'components'
import {useRoute, useNavigation} from '@react-navigation/native'
import DetailListing from '../components/detail/DetailListing'
import DetailListingLoader from '../components/detail/DetailListingLoader'

const LISTING_QUERY = graphql`
  query ListingScreenQuery($listingId: ID!) {
    node(id: $listingId) {
      ... on Listing {
        ...DetailListing_listing
      }
    }

    viewer {
      ...DetailListing_viewer
    }
  }
`

const ListingScreen = () => {
  // @ts-ignore
  const {params: {listing, listingId} = {}} = useRoute()
  const {setOptions} = useNavigation()

  useEffect(() => {
    setOptions({title: listing?.title || ''})
  }, [])

  return (
    <Container>
      <Query query={LISTING_QUERY} variables={{listingId}}>
        {({props, error, retry}) => {
          if (props && props.node) {
            return (
              <DetailListing
                retry={retry}
                listing={props.node}
                viewer={props.viewer}
              />
            )
          } else if (!props && error) {
            return <ErrorState message={error.message} retry={retry} />
          } else {
            return <DetailListingLoader />
          }
        }}
      </Query>
    </Container>
  )
}

export default ListingScreen
