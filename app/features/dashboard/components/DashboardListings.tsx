import React from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {ListingCarousel} from 'components'

interface DashboardListingsProps {
  viewer?: DashboardListings_viewer
  loading: boolean
}

const DashboardListings = ({viewer, loading}: DashboardListingsProps) => {
  return (
    <>
      <ListingCarousel
        title="Active Items"
        loading={loading}
        listings={viewer?.listings?.nodes}
        viewer={viewer}
      />
    </>
  )
}

export default createFragmentContainer(DashboardListings, {
  viewer: graphql`
    fragment DashboardListings_viewer on User {
      listings {
        nodes {
          id
          ...ListingCard_listing
        }
      }
      ...ListingCard_viewer
    }
  `,
})
