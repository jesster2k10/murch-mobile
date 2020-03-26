import {push} from 'navigation/service'
import {routes} from 'navigation/routes'
import {Destination} from 'features/category/store/actions'

const goToCategory = (
  category: any,
  destination?: Destination,
  maxCategories?: number,
) => {
  push(routes.categories.page, {
    category,
    categoryId: category?.id || category?.__id,
    destination,
    maxCategories,
  })
}

const goToCategories = (destination: Destination, maxCategories?: number) => {
  push(routes.modals.categories, {
    screen: routes.categories.list,
    params: {
      destination,
      maxCategories,
    },
  })
}

export default {goToCategory, goToCategories}
