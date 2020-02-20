import React from 'react'
import {graphql} from 'react-relay'
import {Container, Query} from 'components'
import LikesList from '../components/LikesList'

const LIKES_QUERY = graphql`
  query LikesScreenQuery($listingId: ID!) {
    node(id: $listingId) {
      ... on Listing {
        ...LikesList_listing
      }
    }
  }
`

const LikesScreen = () => {
  const listingId = 'TGlzdGluZy0xMDc='
  return (
    <Container>
      <Query query={LIKES_QUERY} variables={{listingId}}>
        {({props, error, retry}) => (
          <LikesList
            loading={!props && !error}
            error={error}
            listing={props && props.node}
            retry={retry}
          />
        )}
      </Query>
    </Container>
  )
}

export default LikesScreen
