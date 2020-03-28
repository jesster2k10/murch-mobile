import {navigate} from 'navigation/service'
import routes from 'navigation/routes'

const openCreateOffer = () => navigate(routes.modals.createOffer, {})

const goToOffers = () =>
  navigate(routes.main.offers, {
    screen: routes.offers.list,
  })

export default {openCreateOffer, goToOffers}
