import {CategorySelectors} from 'selectors'

export default {
  create: {
    selectedCategories: CategorySelectors.selected('createListing'),
  },
}
