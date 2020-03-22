import React from 'react'
import {graphql} from 'react-relay'
import {Query, Container} from 'components'
import {useRoute} from '@react-navigation/native'
import CommentsList from '../components/comment/CommentsList'

const COMMENTS_QUERY = graphql`
  query CommentsScreenQuery($listingId: ID!) {
    listing: node(id: $listingId) {
      ... on Listing {
        ...CommentsList_listing
      }
    }
  }
`

const CommentsScreen = () => {
  // @ts-ignore
  const {params: {listingId} = {}} = useRoute()

  return (
    <Container>
      <Query query={COMMENTS_QUERY} variables={{listingId}}>
        {({props, error, retry}) => (
          <CommentsList
            listing={props && props.listing}
            error={error}
            loading={!props && !error}
            retry={retry}
          />
        )}
      </Query>
    </Container>
  )
}

export default CommentsScreen
