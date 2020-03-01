import React from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import {ExploreCategories_categories} from 'generated/ExploreCategories_categories.graphql'
import {TagCollection} from 'components'
import {ExploreActions} from 'navigation/actions'

interface ExploreCategoriesProps {
  categories?: ExploreCategories_categories
}

const ExploreCategories = ({categories}: ExploreCategoriesProps) => {
  const styles = {
    list: {paddingHorizontal: 8},
  }
  return (
    <TagCollection
      tags={categories?.nodes}
      titleExtractor={category => category.name}
      keyExtractor={category => category.id}
      theme="monochrome"
      showsHorizontalScrollIndicator={false}
      selectedTheme="dark"
      listStyle={styles.list}
      onTagPress={ExploreActions.goToExplorePage}
      scrollable
      small
    />
  )
}

export default createFragmentContainer(ExploreCategories, {
  categories: graphql`
    fragment ExploreCategories_categories on CategoryConnection {
      nodes {
        id
        name
      }
    }
  `,
})
