import React from 'react'
import {Container} from 'components'
import {Formik} from 'formik'
import * as yup from 'yup'
import routes from 'navigation/routes'
import {useNavigation} from '@react-navigation/native'
import useSignUp from '../hooks/useSignUp'
import RegisterEmailForm from '../components/RegsterEmailForm'

const RegisterEmailScreenScreen = () => {
  const {values, onChangeValues} = useSignUp()
  const {navigate} = useNavigation()
  const validationSchema = yup.object().shape({
    email: yup
      .string()
      .email()
      .required(),
  })
  const onSubmit = (formValues: typeof values) => {
    onChangeValues(formValues)
    navigate(routes.auth.register.username)
  }

  return (
    <Container>
      <Formik
        validateOnMount
        validationSchema={validationSchema}
        initialValues={values}
        onSubmit={onSubmit}>
        <RegisterEmailForm />
      </Formik>
    </Container>
  )
}

export default RegisterEmailScreenScreen
