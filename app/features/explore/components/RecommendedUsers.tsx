import React from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {RecommendedUsers_viewer} from 'generated/RecommendedUsers_viewer.graphql'
import isEmpty from 'lodash/isEmpty'
import {List, UserCard} from 'components'

interface RecommendedUsersProps {
  viewer: RecommendedUsers_viewer
}

const RecommendedUsers = ({viewer}: RecommendedUsersProps) => {
  const users = viewer.recommendedUsers?.nodes?.filter(node => !isEmpty(node)) || []
  return (
    <List
      data={users}
      renderItem={({item}) => <UserCard user={item} />}
      horizontal
      pagingEnabled
    />
  )
}

export default createFragmentContainer(RecommendedUsers, {
  viewer: graphql`
    fragment RecommendedUsers_viewer on User {
      id
      recommendedUsers {
        nodes {
          id
          ...UserCard_user
        }
      }
    }
  `,
})