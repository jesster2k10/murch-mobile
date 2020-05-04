import {graphql} from 'react-relay'
import {LikeListingMutationVariables} from 'generated/LikeListingMutation.graphql'
import {useCallback} from 'react'
import {mutate} from '../helper'

const mutation = graphql`
  mutation LikeListingMutation($listingId: ID!, $liked: Boolean!) {
    likeListing(input: {listingId: $listingId, liked: $liked}) {
      listing {
        id
        liked
        likesCount
        likes(first: 2) {
          nodes {
            id
            username
            avatar {
              url
            }
          }
        }
      }
    }
  }
`

function commit(variables: LikeListingMutationVariables, listing: any) {
  return mutate({
    mutation,
    variables,
    optimisticResponse: {
      likeListing: {
        listing: {
          id: variables.listingId,
          liked: variables.liked,
          likesCount: listing.likesCount,
          likes: {
            nodes: listing.likes?.nodes || [],
          },
        },
      },
    },
  }).catch(() => {})
}

function useCommit(listing: any) {
  return useCallback(
    (liked: boolean) => {
      commit(
        {
          listingId: listing.id,
          liked,
        },
        listing,
      )
    },
    [listing],
  )
}

export default {commit, useCommit}
