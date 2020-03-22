import {graphql} from 'react-relay'
import {mutate, useMutationCommit} from 'store/mutations'
import {SignOutMutationResponse} from 'generated/SignOutMutation.graphql'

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
