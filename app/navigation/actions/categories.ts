import {push} from 'navigation/service'
import {routes} from 'navigation/routes'
import {Destination} from 'features/category/store/actions'

const goToCategory = (category: any, destination?: Destination) => {
  push(routes.categories.page, {
    category,
    categoryId: category?.id || category?.__id,
    destination,
  })
}

const goToCategories = (destination?: Destination) => {
  push(routes.categories.list, {
    destination,
  })
}

export default {goToCategory, goToCategories}
