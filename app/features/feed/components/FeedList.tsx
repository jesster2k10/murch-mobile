import React from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import {FeedList_viewer} from 'generated/FeedList_viewer.graphql'
import isEmpty from 'lodash/isEmpty'
import {Text} from 'components'
import {View} from 'react-native'

interface FeedListProps {
  viewer?: FeedList_viewer
}

const FeedList = ({viewer}: FeedListProps) => {
  const listings =
    viewer?.feed?.edges
      ?.map(edge => edge?.node)
      .filter(node => node?.targetType === 'LISTING')
      .filter(node => !isEmpty(node?.target))
      .map(node => node!.target) || []

  return (
    <View>
      {listings.map((listing, index) => (
        <Text key={index}>{JSON.stringify(listing)}</Text>
      ))}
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
