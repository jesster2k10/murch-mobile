import React, {useEffect} from 'react'
import {Container, Form, Button, Whisper} from 'components'
import {Formik} from 'formik'
import {useAuth} from 'hooks'
import styled from 'styled-components/native'
import isEmpty from 'lodash/isEmpty'
import loginValidationSchema from '../validation/login'

const LoginScreen = () => {
  const {
    signIn,
    signInLoading: loading,
    signInError: error,
    authHeaders,
  } = useAuth()
  const initialValues = {
    email: '',
    password: '',
  }
  const handleSubmit = (values: typeof initialValues) => {
    signIn(values.email, values.password)
  }

  // useEffect(() => {
  //   if (!isEmpty(error) && isEmpty(authHeaders)) {
  //     console.log(error)
  //     Whisper.whistle('Failed to login', {theme: 'error'})
  //   }
  // }, [error])

  return (
    <Container>
      <Formik
        validateOnMount
        validationSchema={loginValidationSchema}
        initialValues={initialValues}
        onSubmit={handleSubmit}>
        <Form scrollable={false}>
          <Form.InputRow
            name="email"
            title="Email"
            placeholder="example@mail.com"
            keyboardType="email-address"
          />
          <Form.InputRow
            name="password"
            title="Password"
            placeholder="********"
            secureTextEntry
          />
          <Form.Submit title="Sign In" loading={loading} />
        </Form>
      </Formik>
      <Other>
        <Button theme="clear-dark">Don&apos;t have an account?</Button>
        <Button theme="clear-dark">Forgot Your Password?</Button>
      </Other>
    </Container>
  )
}

const Other = styled.View`
  flex-direction: row;
  justify-content: space-between;
  padding-top: 15px;
  padding-left: 5px;
  padding-right: 5px;
`

export default LoginScreen
