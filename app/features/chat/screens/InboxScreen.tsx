import React from 'react'
import {Container, Query, UnAuthenticatedEmptyState} from 'components'
import {graphql} from 'react-relay'
import {useAuth, useAuthModal} from 'hooks'
import InboxList from '../components/InboxList'

const INBOX_QUERY = graphql`
  query InboxScreenQuery {
    viewer {
      ...InboxList_viewer
    }
  }
`

const InboxScreen = () => {
  const {signedIn} = useAuth()
  const modalProps = useAuthModal()

  if (!signedIn) {
    return <UnAuthenticatedEmptyState {...modalProps} icon="message-square" />
  }

  return (
    <Container>
      <Query query={INBOX_QUERY}>
        {({props, error, retry}) => (
          <InboxList
            error={error}
            retry={retry}
            loading={!props && !error}
            viewer={props && props.viewer}
          />
        )}
      </Query>
    </Container>
  )
}

export default InboxScreen
