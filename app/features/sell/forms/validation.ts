import * as yup from 'yup'

const validationSchema = yup.object().shape({
  title: yup
    .string()
    .required()
    .min(2)
    .max(50),
  description: yup
    .string()
    .required()
    .min(1)
    .max(2250),
  categories: yup
    .array()
    .min(1)
    .required(),
  tags: yup
    .array()
    .min(1)
    .required(),
  price: yup
    .number()
    .required()
    .min(0)
    .max(999999999),
  compareAtPrice: yup
    .number()
    .min(0)
    .max(999999999),
  grams: yup.number().min(0),
  inventory: yup
    .number()
    .min(0)
    .required(),
})

export default validationSchema
