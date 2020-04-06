import React from 'react'
import {View, Text} from 'react-native'
import {graphql, createFragmentContainer} from 'react-relay'
import {SuggestedUsers_user} from 'generated/SuggestedUsers_user.graphql'
import { List } from 'components'

interface SuggestedUsersProps {
  user: SuggestedUsers_user
  loading?: boolean
  error?: any
}

const SuggestedUsers = ({user, loading, error}: SuggestedUsersProps) => {
  const suggested = user?.similarUsers?.nodes || []

  return (
    <List data={suggested} loading={loading} error={error} />
  )
}

export default createFragmentContainer(SuggestedUsers, {
  user: graphql`
    fragment SuggestedUsers_user on User {
      id
      similarUsers {
        nodes {
          id
          name
          username
          follows
          ...Avatar_user
        }
      }
    }
  `,
})
