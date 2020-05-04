import React from 'react'
import {Container} from 'components'
import {Formik} from 'formik'
import * as yup from 'yup'
import routes from 'navigation/routes'
import {useNavigation} from '@react-navigation/native'
import {useStore} from 'hooks'
import {observer} from 'mobx-react'
import RegisterEmailForm from '../components/RegsterEmailForm'

const RegisterEmailScreen = () => {
  const {
    auth: {signUpForm: values, setSignUpFormValues},
  } = useStore()
  const {navigate} = useNavigation()
  const validationSchema = yup.object().shape({
    email: yup.string().email().required(),
  })
  const onSubmit = (formValues: typeof values) => {
    setSignUpFormValues(formValues)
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

export default observer(RegisterEmailScreen)
