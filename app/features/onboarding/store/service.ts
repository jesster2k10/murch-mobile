import {OnboardingForm} from 'features/onboarding/form/schema'
import {UpdateProfileMutation} from 'mutations'
import isEmpty from 'lodash/isEmpty'
import {uriEncode, websiteUrl, getDeepLink} from 'utils/links'
import {getAuthHeaders} from 'store/auth'

type ValidationErrorHandler = (errors?: {
  fullMessages: readonly string[]
}) => void

class OnboardingService {
  public constructor(protected readonly form: OnboardingForm) {
    this.form = form
  }

  public async setupShop(validationErrorHandler?: ValidationErrorHandler) {
    // await this.updateProfile(validationErrorHandler)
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
    console.log(errors)

    if (!isEmpty(errors) && errors) {
      if (validationErrorHandler) {
        validationErrorHandler(errors!)
      }
      throw new Error('Failed to setup store')
    }
  }

  private async getStripeURI() {
    const authHeaders = await getAuthHeaders()
    const params = {
      data: {
        ...this.form.stripe,
        redirect_uri: getDeepLink('callback'),
      },
      access_token: authHeaders?.accessToken,
      client: authHeaders?.client,
      uid: authHeaders?.uid,
    }
    const path = websiteUrl('api/stripe/authorize')
    return uriEncode(path, params)
  }
}

export default OnboardingService
