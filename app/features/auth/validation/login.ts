import * as yup from 'yup'

const loginValidationSchema = yup.object().shape({
  login: yup.string().required(),
  password: yup.string().required(),
})

export default loginValidationSchema
