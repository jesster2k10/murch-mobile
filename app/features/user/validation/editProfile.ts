import * as yup from 'yup'

const editProfileValidationSchema = yup.object().shape({
  bio: yup
    .string()
    .min(1)
    .max(250)
    .nullable(),
  name: yup
    .string()
    .min(3)
    .max(30),
  username: yup
    .string()
    .required()
    .min(2)
    .max(35),
  vacationEnabled: yup
    .bool()
    .nullable()
    .notRequired(),
  vacationMessage: yup
    .string()
    .when('vacationEnabled', {
      is: true,
      then: yup.string().required(),
    })
    .min(1)
    .max(150)
    .nullable(),
  vacationUntill: yup
    .date()
    .when('vacationEnabled', {
      is: true,
      then: yup.date().required(),
    })
    .nullable(),
})

export default editProfileValidationSchema
