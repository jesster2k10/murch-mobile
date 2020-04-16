import React from 'react'
import {graphql} from 'react-relay'
import {Container, Query} from 'components'
import {useRoute} from '@react-navigation/native'
import UserFollowersList from '../components/UserFollowersList'

const FOLLOWERS_QUERY = graphql`
  query UserFollowersScreenQuery($userId: ID!) {
    user: node(id: $userId) {
      ...UserFollowersList_user
    }
  }
`

const UserFollowersScreen = () => {
  const {params: {userId = ''} = {}} = useRoute<any>()
  return (
    <Container>
      <Query query={FOLLOWERS_QUERY} variables={{userId}}>
        {({error, props, retry}) => (
          <UserFollowersList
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

export {UserFollowersScreen}
