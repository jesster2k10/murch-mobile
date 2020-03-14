import React from 'react'
import {ListRenderItemInfo} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {Category_category} from 'generated/Category_category.graphql'
import {List} from 'components'
import CategoryRow from './CategoryRow'

interface CategoryProps {
  category?: Category_category
  loading?: boolean
  error?: any
  retry?: any
}

const Category = ({category, loading, error, retry}: CategoryProps) => {
  const items = category?.subcategories?.nodes || []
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

export default createFragmentContainer(Category, {
  category: graphql`
    fragment Category_category on Category {
      id
      name
      nestedName
      subcategories {
        nodes {
          id
          name
          hasSubcategories
          nestedName
        }
      }
    }
  `,
})
