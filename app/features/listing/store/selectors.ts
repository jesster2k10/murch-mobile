import {CategoriesSelector} from 'features/category'

export default {
  create: {
    selectedCategories: CategoriesSelector.selected('createListing'),
  },
}
