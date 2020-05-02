export interface OnboardingForm {
  name: string
  bio: string
  avatarBlobId?: string
  avatar?: {
    url: string
  }
  shopAttributes: {
    enabledOffers: boolean
    enabledComments: boolean
    enabledNotifications: boolean
    currency?: any
    countryCode?: any
    isoLanguage?: any
  }
  stripe: {
    country?: string
    first_name: string
    last_name: string
    phone: string
  }
}

export const initialValues: OnboardingForm = {
  name: '',
  bio: '',
  avatarBlobId: undefined,
  avatar: undefined,
  shopAttributes: {
    enabledOffers: true,
    enabledNotifications: true,
    enabledComments: true,
    currency: undefined,
    countryCode: undefined,
    isoLanguage: undefined,
  },
  stripe: {
    country: undefined,
    first_name: '',
    last_name: '',
    phone: '',
  },
}
