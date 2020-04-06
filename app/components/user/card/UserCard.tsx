import React from 'react'
import {View, Text} from 'react-native'
import {graphql, createFragmentContainer} from 'react-relay'
import {UserCard_user} from 'generated/UserCard_user.graphql'
import styled from 'styled-components/native'

interface UserCardProps {
  user?: UserCard_user | null
}

const UserCard = ({user}: UserCardProps) => {
  if (!user) return null

  return (
    <View>
      <Text>{user.name}</Text>
    </View>
  )
}

const Container = styled.View``

const Header = styled.View``

export default createFragmentContainer(UserCard, {
  user: graphql`
    fragment UserCard_user on User {
      id
      name
      username
      listings {
        nodes {
          ...ListingGridItem_listing
        }
      }
      ...Avatar_user
    }
  `,
})
