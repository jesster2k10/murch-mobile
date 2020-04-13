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
