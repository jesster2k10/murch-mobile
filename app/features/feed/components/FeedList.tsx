import React from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import isEmpty from 'lodash/isEmpty'
import {Text} from 'components'
import {View} from 'react-native'
import {FeedList_viewer} from 'generated/FeedList_viewer.graphql'
import ListingItem from 'components/listings/item/ListingItem'
import get from 'lodash/get'

interface FeedListProps {
  viewer?: FeedList_viewer
}

const FeedList = ({viewer}: FeedListProps) => {
  const activities =
    viewer?.feed?.edges
      ?.map(edge => edge?.node)
      .filter(node => node?.targetType === 'LISTING')
      .filter(node => !isEmpty(node?.target)) || []

  return (
    <View>
      {activities.map((activity, index) => {
        if (!activity) return null
        return <ListingItem key={activity.id} listing={activity.target} />
      })}
    </View>
  )
}

export default createFragmentContainer(FeedList, {
  viewer: graphql`
    fragment FeedList_viewer on Viewer {
      feed(first: 15) @connection(key: "FeedList_feed") {
        edges {
          node {
            ... on Activity {
              id
              targetType
              target {
                ... on Listing {
                  ...ListingItem_listing
                }
              }
            }
          }
        }
      }
    }
  `,
})
