import React from 'react'
import {graphql} from 'react-relay'
import {Query} from 'components/relay/Query'
import {ActivityIndicator} from 'react-native'
import {ErrorState} from 'components/states'
import CategoryPicker from './CategoryPicker'

const CATEGORIES_QUERY = graphql`
  query CategoryPickerContainerQuery {
    categories(first: 100, parentCategoriesOnly: true) {
      ...CategoriesList_categories
    }
  }
`

const CategoryPicker = () => {
  return (
    <Query query={CATEGORIES_QUERY}>
      {({props, error, retry}) => {
        if (!props && !error) {
          return <ActivityIndicator />
        }

        if (!props && error) {
          return <ErrorState />
        }

        return <CategoryPicker categories={props && props.categories} />
      }}
    </Query>
  )
}

export default CategoryPicker
