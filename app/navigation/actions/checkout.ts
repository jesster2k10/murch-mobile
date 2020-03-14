import {navigate} from '../service'
import {routes} from '../routes'

const goToCheckout = () => {
  navigate(routes.modals.checkout, {})
}

export default {
  goToCheckout,
}
