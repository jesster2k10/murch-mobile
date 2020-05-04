import React from 'react'
import {Container} from 'components'
import {Formik} from 'formik'
import {useNavigation} from '@react-navigation/native'
import {routes} from 'navigation/routes'
import * as yup from 'yup'
import {useStore} from 'hooks'
import {observer} from 'mobx-react'
import RegisterUsernameForm from '../components/RegisterUsernameForm'

const RegisterUsernameScreen = () => {
  const {
    auth: {setSignUpFormValues, signUpForm: values},
  } = useStore()
  const {navigate} = useNavigation()
  const validationSchema = yup.object().shape({
    username: yup
      .string()
      .matches(
        /^(?!.*\.\.)(?!.*\.z)[^\W][\w.]{0,29}$/,
        'This username is invalid',
      )
      .required(),
  })
  const onSubmit = (formValues: typeof values) => {
    setSignUpFormValues(formValues)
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

export default observer(RegisterUsernameScreen)
