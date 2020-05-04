import React from 'react'
import {Container, Form, Button} from 'components'
import {Formik} from 'formik'
import {observer} from 'mobx-react'
import {useStore} from 'hooks'
import styled from 'styled-components/native'
import routes from 'navigation/routes'
import {useNavigation} from '@react-navigation/native'
import loginValidationSchema from '../validation/login'

const LoginScreen = () => {
  const {auth: store} = useStore()
  const {navigate} = useNavigation()
  const initialValues = {
    login: '',
    password: '',
  }
  const handleSubmit = (values: typeof initialValues) => {
    store.signIn(values.login, values.password)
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
            name="login"
            placeholder="Email or Username"
            keyboardType="email-address"
          />
          <Form.InputRow
            name="password"
            placeholder="Password"
            secureTextEntry
          />
          <Form.Submit
            title="Sign In"
            loading={store.state.signIn === 'pending'}
          />
        </Form>
      </Formik>
      <Other>
        <Button theme="clear-dark">Don&apos;t have an account?</Button>
        <Button
          theme="clear-dark"
          onPress={() => navigate(routes.auth.forgotPassword)}>
          Forgot Your Password?
        </Button>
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

export default observer(LoginScreen)
