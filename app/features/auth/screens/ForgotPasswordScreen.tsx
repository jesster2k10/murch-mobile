import React from 'react'
import {Formik} from 'formik'
import {Form, Container} from 'components'
import {useAuth} from 'hooks'
import * as yup from 'yup'

const ForgotPasswordScreen = () => {
  const {resetPassword, resetPasswordLoading} = useAuth()
  const initialValues = {
    login: '',
  }

  const onSubmit = ({login}: typeof initialValues) => {
    resetPassword(login)
  }

  return (
    <Container>
      <Formik
        validateOnMount
        validationSchema={yup.object().shape({login: yup.string().required()})}
        onSubmit={onSubmit}
        initialValues={initialValues}>
        <Form>
          <Form.Group
            title="Trouble Signing In?"
            message="Enter your username or email address and we'll send you a link to get you back into your account.">
            <Form.InputRow
              name="login"
              placeholder="Enter your email or Username"
            />
            <Form.Submit title="Submit" loading={resetPasswordLoading} />
          </Form.Group>
        </Form>
      </Formik>
    </Container>
  )
}

export default ForgotPasswordScreen
