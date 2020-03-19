import * as yup from 'yup'

const onboardingValidationSchema = yup.object().shape({
  name: yup
    .string()
    .required()
    .min(1)
    .max(30),
  bio: yup
    .string()
    .min(1)
    .max(150),
  avatarBlobId: yup.string().required(),
  shopAttributes: yup.object().shape({
    enabledOffers: yup.boolean(),
    enabledComments: yup.boolean(),
    enabledNotifications: yup.boolean(),
    currency: yup.string().required(),
    countryCode: yup.string().required(),
    isoLanguage: yup.string().required(),
  }),
  stripe: yup.object().shape({
    country: yup.string().required(),
    first_name: yup.string().required(),
    last_name: yup.string().required(),
    phone: yup.string().notRequired(),
  }),
})

export default onboardingValidationSchema
