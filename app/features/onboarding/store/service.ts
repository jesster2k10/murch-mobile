import {OnboardingForm} from 'features/onboarding/form/schema'
import {UpdateProfileMutation} from 'mutations'
import isEmpty from 'lodash/isEmpty'
import {uriEncode, websiteUrl, getDeepLink} from 'utils/links'
import {authService} from 'services'

type ValidationErrorHandler = (errors?: {
  fullMessages: readonly string[]
}) => void

class OnboardingService {
  public constructor(protected readonly form: OnboardingForm) {
    this.form = form
  }

  public async setupShop(validationErrorHandler?: ValidationErrorHandler) {
    await this.updateProfile(validationErrorHandler)
    const authorizeURI = await this.getStripeURI()
    return {authorizeURI}
  }

  private async updateProfile(validationErrorHandler?: ValidationErrorHandler) {
    const {updateProfile} = await UpdateProfileMutation.commit({
      name: this.form.name,
      bio: this.form.bio,
      avatarBlobId: this.form.avatarBlobId,
      shopAttributes: this.form.shopAttributes,
    })
    if (!updateProfile) {
      throw new Error('Failed to setup store')
    }
    const {errors} = updateProfile

    if (!isEmpty(errors) && errors) {
      if (validationErrorHandler) {
        validationErrorHandler(errors!)
      }
      throw new Error('Failed to setup store')
    }
  }

  private async getStripeURI() {
    const access_token = await authService.fetchAccessToken()
    const params = {
      data: {
        ...this.form.stripe,
        redirect_uri: getDeepLink('callback'),
      },
      access_token,
    }
    const path = websiteUrl('api/stripe/authorize')
    return uriEncode(path, params)
  }
}

export default OnboardingService
