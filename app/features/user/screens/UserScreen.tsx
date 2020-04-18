import React, {useEffect} from 'react'
import {graphql} from 'react-relay'
import {Query, Fade} from 'components'
import {ActivityIndicator} from 'react-native'
import {useRoute, useNavigation} from '@react-navigation/native'
import styled from 'styled-components/native'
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
    <Query query={USER_QUERY} variables={{userId}}>
      {({error, props, retry}) => {
        const loading = !error && !props
        return (
          <>
            <LoadingContainer visible={loading} direction="cross">
              <ActivityIndicator />
            </LoadingContainer>
            {!loading && props && props.user && (
              <User user={props.user} viewer={props.viewer} retry={retry} />
            )}
          </>
        )
      }}
    </Query>
  )
}

const LoadingContainer = styled(Fade)`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  justify-content: center;
  align-items: center;
  background-color: ${({theme}) => theme.background};
`
