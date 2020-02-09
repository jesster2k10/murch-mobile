import stripe from 'tipsi-stripe'
// @ts-ignore
import {STRIPE_PUBLISHABLE_KEY} from 'react-native-dotenv'

stripe.setOptions({
  publishableKey: STRIPE_PUBLISHABLE_KEY,
})
