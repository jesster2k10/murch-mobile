import React from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {UserFeedback_user} from 'generated/UserFeedback_user.graphql'
import {List} from 'components'

interface UserFeedbackProps {
  user: UserFeedback_user
  listProps?: object
}

const UserFeedback = ({listProps}: UserFeedbackProps) => {
  return <List {...listProps} />
}

export default createFragmentContainer(UserFeedback, {
  user: graphql`
    fragment UserFeedback_user on User {
      id
    }
  `,
})
