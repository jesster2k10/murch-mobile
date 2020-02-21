import React from 'react'
import {Container, Query} from 'components'
import {graphql} from 'react-relay'
import InboxList from '../components/InboxList'

const INBOX_QUERY = graphql`
  query InboxScreenQuery {
    viewer {
      ...InboxList_viewer
    }
  }
`

const InboxScreen = () => {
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
