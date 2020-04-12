import React from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {DashboardListings_viewer} from 'generated/DashboardListings_viewer.graphql'
import {ListingCarousel} from 'components'
import isEmpty from 'lodash/isEmpty'

interface DashboardListingsProps {
  viewer?: DashboardListings_viewer
  loading: boolean
}

const DashboardListings = ({viewer, loading}: DashboardListingsProps) => {
  const listings = viewer?.shop?.listings?.nodes as any[] || []
  return (
    <ListingCarousel
      title="Active Items"
      loading={loading}
      listings={listings}
      viewer={viewer}
    />
  )
}

export default createFragmentContainer(DashboardListings, {
  viewer: graphql`
    fragment DashboardListings_viewer on User {
      shop {
        listings(first: 5) {
          nodes {
            id
            ...ListingCard_listing
          }
        }
      }

      ...ListingCard_viewer
    }
  `,
})
