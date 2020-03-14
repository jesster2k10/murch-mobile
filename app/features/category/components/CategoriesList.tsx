import React from 'react'
import {ListRenderItemInfo} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {CategoriesList_categories} from 'generated/CategoriesList_categories.graphql'
import {List} from 'components'
import styled from 'styled-components/native'
import CategoryRow from './CategoryRow'

interface CategoriesListProps {
  categories?: CategoriesList_categories
  loading?: boolean
  error?: any
  retry?: any
}

const CategoriesList = ({
  categories,
  loading,
  error,
  retry,
}: CategoriesListProps) => {
  const items = categories?.nodes || []
  const renderItem = ({item}: ListRenderItemInfo<any>) => {
    return <CategoryRow category={item} />
  }

  return (
    <List
      emptyStateMessage="No categories were found"
      data={items}
      loading={loading}
      error={error}
      retry={retry}
      renderItem={renderItem}
    />
  )
}

const SubCategory = styled.View`
  padding-left: 20px;
`

export default createFragmentContainer(CategoriesList, {
  categories: graphql`
    fragment CategoriesList_categories on CategoryConnection {
      nodes {
        id
        name
        hasSubcategories
        nestedName
      }
    }
  `,
})
