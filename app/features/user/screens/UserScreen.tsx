import React from 'react'
import {graphql} from 'react-relay'
import {Query, Fade} from 'components'
import {ActivityIndicator} from 'react-native'
import {useRoute} from '@react-navigation/native'
import styled from 'styled-components/native'
import User from '../components/User'

const USER_QUERY = graphql`
  query UserScreenQuery($userId: ID!) {
    user: node(id: $userId) {
      ... on User {
        ...User_user
      }
    }
  }
`

export const UserScreen = () => {
  // @ts-ignore
  const {params: {userId} = {userId: 'VXNlci01Nw=='}} = useRoute()
  return (
    <Query query={USER_QUERY} variables={{userId}}>
      {({error, props}) => {
        const loading = !error && !props
        return (
          <>
            <LoadingContainer visible={loading} direction="cross">
              <ActivityIndicator />
            </LoadingContainer>
            {!loading && props.user && <User user={props.user} />}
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
`
