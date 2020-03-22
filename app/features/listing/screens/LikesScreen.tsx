import React from 'react'
import {graphql} from 'react-relay'
import {Container, Query} from 'components'
import {useRoute} from '@react-navigation/native'
import LikesList from '../components/likes/LikesList'

const LIKES_QUERY = graphql`
  query LikesScreenQuery($listingId: ID!) {
    node(id: $listingId) {
      ... on Listing {
        ...LikesList_listing
      }
    }

    viewer {
      id
    }
  }
`

const LikesScreen = () => {
  // @ts-ignore
  const {params: {listingId} = {}} = useRoute()
  return (
    <Container>
      <Query query={LIKES_QUERY} variables={{listingId}}>
        {({props, error, retry}) => {
          return (
            <LikesList
              loading={!props && !error}
              error={error}
              listing={props && props.node}
              retry={retry}
              viewer={props && props.viewer}
            />
          )
        }}
      </Query>
    </Container>
  )
}

export default LikesScreen
