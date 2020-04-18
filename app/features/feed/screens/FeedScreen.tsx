import React from 'react'
import {Container, Query, UnAuthenticatedEmptyState} from 'components'
import {graphql} from 'react-relay'
import {useAuth, useAuthModal} from 'hooks'
import FeedList from '../components/FeedList'

const FEED_QUERY = graphql`
  query FeedScreenQuery {
    viewer {
      ...FeedList_viewer
    }
  }
`

export const FeedScreen = () => {
  const {signedIn} = useAuth()
  const modalProps = useAuthModal()

  if (!signedIn) {
    return (
      <UnAuthenticatedEmptyState
        {...modalProps}
        icon="feed"
        iconType="simple-line-icons"
      />
    )
  }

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
