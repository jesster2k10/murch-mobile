import React from 'react'
import {Container, Query, UnAuthenticatedEmptyState} from 'components'
import {graphql} from 'react-relay'
import {useAuthModal, useStore} from 'hooks'
import {observer} from 'mobx-react'
import InboxList from '../components/InboxList'

const INBOX_QUERY = graphql`
  query InboxScreenQuery {
    viewer {
      ...InboxList_viewer
    }
  }
`

const InboxScreen = () => {
  const {auth: store} = useStore()
  const modalProps = useAuthModal()

  if (!store.signedIn) {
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

export default observer(InboxScreen)
