import React from 'react'
import {graphql} from 'react-relay'
import {Container, Query} from 'components'
import {useRoute} from '@react-navigation/native'
import UserFollowingList from '../components/UserFollowingList'

const FOLLOWING_QUERY = graphql`
  query UserFollowingScreenQuery($userId: ID!) {
    user: node(id: $userId) {
      ...UserFollowingList_user
    }
  }
`

const UserFollowingScreen = () => {
  const {params: {userId = ''} = {}} = useRoute<any>()
  return (
    <Container>
      <Query query={FOLLOWING_QUERY} variables={{userId}}>
        {({error, props, retry}) => (
          <UserFollowingList
            loading={!props && !error}
            user={props?.user}
            error={error}
            retry={retry}
          />
        )}
      </Query>
    </Container>
  )
}

export {UserFollowingScreen}
