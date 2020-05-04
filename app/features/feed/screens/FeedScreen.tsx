import React from 'react'
import {Container, Query, UnAuthenticatedEmptyState} from 'components'
import {graphql} from 'react-relay'
import {useAuthModal, useStore} from 'hooks'
import {observer} from 'mobx-react'
import FeedList from '../components/FeedList'

const FEED_QUERY = graphql`
  query FeedScreenQuery {
    viewer {
      ...FeedList_viewer
    }
  }
`

const FeedScreen = () => {
  const {
    auth: {signedIn},
  } = useStore()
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

export default observer(FeedScreen)
