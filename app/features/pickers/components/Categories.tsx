import React, {useState} from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import {Categories_categories} from 'generated/Categories_categories.graphql'

import styled from 'styled-components/native'
import CategoryTag from './CategoryTag'
import CategoriesLoader from './CategoriesLoader'
import {CategoryTag_category} from 'generated/CategoryTag_category.graphql'
import isEmpty from 'lodash/isEmpty'
import get from 'lodash/get'
import {Text} from 'components/'

interface CategoryListProps {
  categories?: Categories_categories
  loading?: boolean
  error?: any
  retry?: any
}

const Categories = ({categories, loading, error, retry}: CategoryListProps) => {
  const [selectedCategory, selectCategory] = useState<
    CategoryTag_category | undefined
  >()

  if (loading) {
    return <CategoriesLoader />
  }

  return (
    <Container>
      <Grid>
        {categories?.nodes?.map(node => (
          <CategoryTag
            key={get(node, '__id')}
            category={node}
            onSelect={selectCategory}
          />
        ))}
      </Grid>
      {!isEmpty(selectedCategory) && (
        <Selected>
          <Grid>
            {selectedCategory?.subcategories?.nodes.map(node => (
              <CategoryTag key={get(node, 'id')} category={node} />
            ))}
          </Grid>
        </Selected>
      )}
    </Container>
  )
}

const Container = styled.View``

const Grid = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  padding-top: ${({theme}) => theme.containerPadding}px;
  padding-left: ${({theme}) => theme.containerPadding}px;
`

const Selected = styled.View``

export default createFragmentContainer(Categories, {
  categories: graphql`
    fragment Categories_categories on CategoryConnection {
      nodes {
        ...CategoryTag_category
      }
    }
  `,
})
