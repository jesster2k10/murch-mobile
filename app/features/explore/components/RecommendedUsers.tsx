import React from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {RecommendedUsers_viewer} from 'generated/RecommendedUsers_viewer.graphql'
import { UserCard } from 'components/user'
import isEmpty from 'lodash/isEmpty'
import get from 'lodash/get'

interface RecommendedUsersProps {
  viewer: RecommendedUsers_viewer
}

const RecommendedUsers = ({viewer}: RecommendedUsersProps) => {
  const users = viewer.recommendedUsers?.nodes?.filter(node => !isEmpty(node)) || []
  return (
    <>
      {users.map(user => (<UserCard user={user} key={get(user, 'id')} />))}
    </>
  )
}

export default createFragmentContainer(RecommendedUsers, {
  viewer: graphql`
    fragment RecommendedUsers_viewer on User {
      id
      recommendedUsers(first: 5) {
        nodes {
          id
          ...UserCard_user
        }
      }
    }
  `,
})