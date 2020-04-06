import {graphql} from 'react-relay'
import {mutate} from 'store/mutations'
import {BookmarkListingMutationVariables} from 'generated/BookmarkListingMutation.graphql'
import {useCallback} from 'react'

const mutation = graphql`
  mutation BookmarkListingMutation($listingId: ID!, $bookmarked: Boolean!) {
    bookmarkListing(input: {listingId: $listingId, bookmarked: $bookmarked}) {
      listing {
        id
        bookmarked
      }
    }
  }
`

function commit(variables: BookmarkListingMutationVariables) {
  return mutate({
    mutation,
    variables,
    optimisticResponse: {
      bookmarkListing: {
        listing: {
          id: variables.listingId,
          bookmarked: variables.bookmarked,
        },
      },
    },
  }).catch(() => {})
}

function useCommit(listing: any) {
  return useCallback(
    (bookmarked: boolean) => {
      commit({
        listingId: listing.id,
        bookmarked,
      })
    },
    [listing],
  )
}

export default {commit, useCommit}
