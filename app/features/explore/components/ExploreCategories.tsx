import React from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import {TagCollection} from 'components'
import {ListingActions} from 'navigation/actions'
import {useColorScheme} from 'react-native-appearance'
import {ExploreCategories_categories} from 'generated/ExploreCategories_categories.graphql'

interface ExploreCategoriesProps {
  categories?: ExploreCategories_categories
}

const ExploreCategories = ({categories}: ExploreCategoriesProps) => {
  const scheme = useColorScheme()
  const styles = {
    list: {paddingHorizontal: 8},
  }
  const theme = scheme === 'dark' ? 'monochrome-bordered' : 'monochrome'
  return (
    <TagCollection
      tags={categories?.nodes}
      titleExtractor={(category) => category.name}
      keyExtractor={(category) => category.id}
      theme={theme}
      showsHorizontalScrollIndicator={false}
      selectedTheme="dark"
      listStyle={styles.list}
      onTagPress={ListingActions.goToCategory}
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
