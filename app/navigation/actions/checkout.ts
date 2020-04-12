import {navigate} from '../service'
import {routes} from '../routes'

const goToCheckout = (cart: any) => {
  navigate('Root', {
    screen: routes.modals.checkout,
    params: {
      cart,
      cartId: cart?.id || cart?.__id
    }
  })
}

export default {
  goToCheckout,
}
