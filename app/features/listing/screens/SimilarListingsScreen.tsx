import React, {useEffect} from 'react'
import {Container, Query} from 'components'
import {graphql} from 'react-relay'
import {useRoute, useNavigation} from '@react-navigation/native'
import {truncate} from 'utils/strings'
import SimilarListings from '../components/SimilarListings'

const SIMILAR_LISTINGS_QUERY = graphql`
  query SimilarListingsScreenQuery($listingId: ID!) {
    listing: node(id: $listingId) {
      ... on Listing {
        ...SimilarListings_listing
      }
    }
  }
`

const SimilarListingsScreen = () => {
  const {params: {listing = {}, listingId = ''} = {}} = useRoute<any>()
  const {setOptions} = useNavigation()

  useEffect(() => {
    setOptions({
      title:
        listing && listing.title
          ? `Similar items to ${truncate(listing.title, 30)}`
          : 'Similar items',
    })
  }, [listing])

  return (
    <Container>
      <Query query={SIMILAR_LISTINGS_QUERY} variables={{listingId}}>
        {({props, error, retry}) => (
          <SimilarListings
            listing={props && props.listing}
            loading={!props && !error}
            error={error}
            retry={retry}
          />
        )}
      </Query>
    </Container>
  )
}

export default SimilarListingsScreen
