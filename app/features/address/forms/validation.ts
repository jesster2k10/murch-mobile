import * as yup from 'yup'

const addressValidationSchema = yup.object().shape({
  line1: yup
    .string()
    .required()
    .min(2),
  line2: yup.string().min(2),
  state: yup
    .string()
    .required()
    .min(2),
  postalCode: yup
    .string()
    .required()
    .min(2),
  city: yup
    .string()
    .required()
    .min(2),
  country: yup
    .object()
    .shape({
      code: yup.string().required(),
    })
    .required(),
})

export default addressValidationSchema
