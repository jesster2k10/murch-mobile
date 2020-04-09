import React from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {RecommendedUsers_viewer} from 'generated/RecommendedUsers_viewer.graphql'
import {List, UserCard} from 'components'
import {useTheme} from 'styled-components'

interface RecommendedUsersProps {
  viewer: RecommendedUsers_viewer
}

const RecommendedUsers = ({viewer}: RecommendedUsersProps) => {
  const {borderTop, containerPadding} = useTheme()
  const users = viewer.recommendedUsers?.nodes || []
  return (
    <>
      <List
        data={users}
        renderItem={({item}) => <UserCard user={item} />}
        horizontal
        pagingEnabled
        contentContainerStyle={{...borderTop, paddingTop: containerPadding}}
        showsHorizontalScrollIndicator={false}
      />
    </>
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
