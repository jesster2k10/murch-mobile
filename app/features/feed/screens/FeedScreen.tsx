import React from 'react'
import {Container, Query} from 'components'
import {graphql} from 'react-relay'
import FeedList from '../components/FeedList'

const FEED_QUERY = graphql`
  query FeedScreenQuery {
    viewer {
      ...FeedList_viewer
    }
  }
`

export const FeedScreen = () => {
  return (
    <Container>
      <Query query={FEED_QUERY} variables={{}}>
        {({error, props, retry}) => (
          <FeedList
            loading={!props && !error}
            viewer={props?.viewer || null}
            error={error}
            retry={retry}
          />
        )}
      </Query>
    </Container>
  )
}
