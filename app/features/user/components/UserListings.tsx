import React from 'react'
import {ListingGrid, ListProps} from 'components'
import {graphql, createFragmentContainer} from 'react-relay'
import {ListingActions} from 'navigation/actions'
import {UserListings_user} from 'generated/UserListings_user.graphql'
import {ListingCard_viewer} from 'generated/ListingCard_viewer.graphql'

interface UserListingsProps {
  user?: UserListings_user
  retry: any
  listProps?: Partial<ListProps<UserListings_user>>
  viewer?: ListingCard_viewer
}

const UserListings = ({user, retry, listProps, viewer}: UserListingsProps) => {
  const isShop = Boolean(user?.shop)
  const emptyStateMessage = isShop
    ? `@${user?.username} has not published any listings yet.`
    : ''
  const listings = user?.shop?.listings?.nodes || []
  return (
    <ListingGrid
      listings={listings}
      onPress={ListingActions.pushToListing}
      emptyStateMessage={emptyStateMessage}
      emptyStateTitle="Nothing for sale"
      retry={retry}
      display="card"
      scrollEventThrottle={6}
      viewer={viewer}
      {...listProps}
    />
  )
}

export default createFragmentContainer(UserListings, {
  user: graphql`
    fragment UserListings_user on User {
      username
      shop {
        listings {
          nodes {
            ...ListingCard_listing
          }
        }
      }
    }
  `,
  viewer: graphql`
    fragment UserListings_viewer on User {
      ...ListingCard_viewer
    }
  `,
})
