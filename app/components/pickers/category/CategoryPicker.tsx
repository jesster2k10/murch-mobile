import React from 'react'
import PickerModal from 'react-native-picker-modal-view'
import {createFragmentContainer, graphql} from 'react-relay'
import {CategoryPicker_categories} from 'generated/CategoryPicker_categories.graphql'

interface CategoryPickerProps {
  categories: CategoryPicker_categories
}

const CategoryPicker = () => {
  return <PickerModal />
}

export default createFragmentContainer(CategoryPicker, {
  categories: graphql`
    fragment CategoryPicker_categories on CategoryConnection {
      nodes {
        name
        id
        subcategories {
          nodes {
            id
            name
            subcategories {
              nodes {
                id
                name
              }
            }
          }
        }
      }
    }
  `,
})
