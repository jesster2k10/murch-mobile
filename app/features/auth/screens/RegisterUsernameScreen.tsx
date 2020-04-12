import React from 'react'
import {Container} from 'components'
import {Formik} from 'formik'
import {useNavigation} from '@react-navigation/native'
import {routes} from 'navigation/routes'
import * as yup from 'yup'
import RegisterUsernameForm from '../components/RegisterUsernameForm'
import useSignUp from '../hooks/useSignUp'

const RegisterUsernameScreenScreen = () => {
  const {values, onChangeValues} = useSignUp()
  const {navigate} = useNavigation()
  const validationSchema = yup.object().shape({
    username: yup
      .string()
      .matches(
        /^(?!.*\.\.)(?!.*\.\z)[^\W][\w.]{0,29}$/,
        'This username is invalid',
      )
      .required(),
  })
  const onSubmit = (formValues: typeof values) => {
    onChangeValues(formValues)
    navigate(routes.auth.register.password)
  }

  return (
    <Container>
      <Formik
        validateOnMount
        onSubmit={onSubmit}
        initialValues={values}
        validationSchema={validationSchema}>
        <RegisterUsernameForm />
      </Formik>
    </Container>
  )
}

export default RegisterUsernameScreenScreen
