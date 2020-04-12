import routes from 'navigation/routes'
import {navigate} from 'navigation/service'

const goToCreateAddress = () => {
  return navigate('Main', {
    screen: routes.main.addresses,
    params: {
      screen: routes.address.create,
    },
  })
}

export default {goToCreateAddress}
