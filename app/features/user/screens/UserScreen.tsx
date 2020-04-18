import React, {useEffect} from 'react'
import {graphql} from 'react-relay'
import {Query, Container} from 'components'
import {useRoute, useNavigation} from '@react-navigation/native'
import get from 'lodash/get'
import User from '../components/User'

const USER_QUERY = graphql`
  query UserScreenQuery($userId: ID!) {
    user: node(id: $userId) {
      ... on User {
        ...User_user
      }
    }

    viewer {
      ...User_viewer
    }
  }
`

export const UserScreen = () => {
  const {
    // @ts-ignore
    params: {userId, user},
  } = useRoute()
  const navigation = useNavigation()

  useEffect(() => {
    navigation.setOptions({title: get(user, 'username')})
  }, [user, navigation.setOptions])

  return (
    <Container>
      <Query query={USER_QUERY} variables={{userId}}>
        {({error, props, retry}) => (
          <User
            user={props?.user}
            viewer={props?.viewer}
            retry={retry}
            loading={!props && !error}
            error={error}
          />
        )}
      </Query>
    </Container>
  )
}
