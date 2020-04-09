import React from 'react'
import {Container, Form, Button} from 'components'
import {Formik} from 'formik'
import useAuth from 'hooks/useAuth'
import styled from 'styled-components/native'
import loginValidationSchema from '../validation/login'

const LoginScreen = () => {
  const {signIn, signInLoading: loading} = useAuth()
  const initialValues = {
    email: '',
    password: '',
  }
  const handleSubmit = (values: typeof initialValues) => {
    signIn(values.email, values.password)
  }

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
