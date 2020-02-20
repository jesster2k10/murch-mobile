import React, {useEffect} from 'react'
import {View, Text, StyleSheet} from 'react-native'
import {
  createPaginationContainer,
  graphql,
  RelayPaginationProp,
} from 'react-relay'
import {useFetchMore} from 'store/relay'
import {ListingGrid, TagCollection} from 'components'
import isEmpty from 'lodash/isEmpty'
import {ExplorePageList_category} from 'generated/ExplorePageList_category.graphql'
import get from 'lodash/get'
import {ListingActions, ExploreActions} from 'navigation/actions'
import styled from 'styled-components/native'
import {useNavigation} from '@react-navigation/native'
import {headerStyle} from 'theme'

interface ExplorePageListProps {
  category?: ExplorePageList_category
  loading?: boolean
  error?: any
  retry?: any
  relay: RelayPaginationProp
}

const ExplorePageList = ({
  category,
  loading,
  error,
  retry,
  relay,
  ...props
}: ExplorePageListProps) => {
  const [fetchMore, fetchMoreLoading] = useFetchMore(relay)
  const listings = category?.listings?.edges
    ?.map(edge => edge?.node)
    .filter(node => !isEmpty(node))
  const subCategories = category?.subcategories?.nodes || []
  const navigation = useNavigation()
  useEffect(() => {
    const borderBottomWidth = isEmpty(subCategories) ? 1 : 0
    navigation.setOptions({
      headerStyle: {...StyleSheet.flatten(headerStyle), borderBottomWidth},
    })
  }, [subCategories])

  return (
    <>
      {!isEmpty(subCategories) && (
        <Header>
          <TagCollection
            theme="monochrome"
            tags={subCategories}
            titleExtractor={c => c.name}
            keyExtractor={c => c.id}
            onTagPress={ExploreActions.pushToExplorePage}
            showsHorizontalScrollIndicator={false}
            scrollable
          />
        </Header>
      )}
      <ListingGrid
        display="card"
        listings={listings}
        loading={loading}
        error={error}
        fetchMore={fetchMore}
        fetchMoreLoading={fetchMoreLoading}
        onPress={ListingActions.goToListing}
      />
    </>
  )
}

const Header = styled.View`
  padding-left: ${({theme}) => theme.containerPadding};
  ${({theme}) => theme.borderBottom}
`

export default createPaginationContainer(
  ExplorePageList,
  {
    category: graphql`
      fragment ExplorePageList_category on Category
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 20}
          cursor: {type: "String"}
        ) {
        listings(first: $count, after: $cursor)
          @connection(key: "ExplorePageList_listings") {
          edges {
            node {
              ...ListingCard_listing
            }
          }
        }

        subcategories(first: 100) {
          nodes {
            id
            name
          }
        }
      }
    `,
  },
  {
    getVariables: (_, {count, cursor}) => ({count, cursor}),
    query: graphql`
      query ExplorePageListPaginationQuery(
        $count: Int!
        $cursor: String
        $categoryId: ID!
      ) {
        node(id: $categoryId) {
          ... on Category {
            ...ExplorePageList_category
              @arguments(count: $count, cursor: $cursor)
          }
        }
      }
    `,
  },
)
