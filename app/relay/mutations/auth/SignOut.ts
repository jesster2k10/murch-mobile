import {graphql} from 'react-relay'
import {SignOutMutationResponse} from 'generated/SignOutMutation.graphql'
import {mutate, useMutationCommit} from '../helper'

const mutation = graphql`
  mutation SignOutMutation {
    signOut(input: {}) {
      loggedOut
    }
  }
`

function commit() {
  return mutate({
    mutation,
    variables: {},
  })
}

function useCommit() {
  return useMutationCommit<null, SignOutMutationResponse>(commit)
}

export default {commit, useCommit}
