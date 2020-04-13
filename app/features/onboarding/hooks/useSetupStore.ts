import {useState, useCallback} from 'react'
import ProgressHUD from '@jesster2k10/rn-progress-hud'
import OnboardingService from '../store/service'
import {OnboardingForm} from '../form/schema'
import useStripeAuthorize from './useStripeAuthorize'

function useSetupStore() {
  const [validationErrors, setValidationErrors] = useState<{
    fullMessages: readonly string[]
  }>()
  const {openAuthorize} = useStripeAuthorize()
  const setupStore = useCallback(
    async (form: OnboardingForm) => {
      ProgressHUD.show('Creating Store')

      try {
        const service = new OnboardingService(form)
        const {authorizeURI} = await service.setupShop(setValidationErrors)
        ProgressHUD.show('Redirecting to Stripe', 'success')
        openAuthorize(authorizeURI)
      } catch (error) {
        ProgressHUD.show(error.message || 'Failed to setup store', 'error')
      }
    },
    [openAuthorize],
  )

  return {setupStore, validationErrors}
}

export default useSetupStore
