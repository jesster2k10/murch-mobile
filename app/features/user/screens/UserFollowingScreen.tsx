import React from 'react'
import {View, Text} from 'react-native'
import {graphql} from 'react-relay'
import {Container, Query} from 'components'
import UserFollowingList from '../components/UserFollowingList'

const FOLLOWING_QUERY = graphql`
  query UserFollowingScreenQuery {
    viewer {
      ...UserFollowingList_viewer
    }
  }
`

const UserFollowingScreen = () => {
  return (
    <Container>
      <Query query={FOLLOWING_QUERY} variables={{}}>
        {({error, props, retry}) => (
          <UserFollowingList
            loading={!props && !error}
            viewer={props?.viewer}
            error={error}
            retry={retry}
          />
        )}
      </Query>
    </Container>
  )
}

export {UserFollowingScreen}
