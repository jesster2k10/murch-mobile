import {navigate, push} from 'navigation/service'
import {routes} from 'navigation/routes'

const goToExplorePage = (category: any) => {
  navigate(routes.explore.page, {
    category,
    categoryId: category?.id,
  })
}

const pushToExplorePage = (category: any) => {
  push(routes.explore.page, {
    category,
    categoryId: category?.id,
  })
}

export default {goToExplorePage, pushToExplorePage}
