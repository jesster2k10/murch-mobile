import React from 'react'
import {View, Text} from 'react-native'
import {graphql, createFragmentContainer} from 'react-relay'

interface UserInfoProps {
  user: UserInfo_user
}

const UserInfo = ({user}: UserInfoProps) => {
  return (
    <View>
      <Text>{user.id}</Text>
    </View>
  )
}

export default createFragmentContainer(UserInfo, {
  user: graphql`
    fragment UserInfo_user on User {
      id
    }
  `,
})
