import React from 'react'
import {useNavigation} from '@react-navigation/native'
import {NavigationButtons, NavigationButton, Form} from 'components'
import styled from 'styled-components/native'
import {Formik} from 'formik'

const RegisterScreen = () => {
  const {setOptions} = useNavigation()
  setOptions({
    headerLeft: () => (
      <NavigationButtons>
        <NavigationButton type="back" />
      </NavigationButtons>
    ),
    headerStyle: {
      borderBottomWidth: 0,
      shadowColor: 'transparent',
    },
  })

  const initialValues = {
    email: '',
    password: '',
    username: '',
    firstName: '',
    lastName: '',
    dateOfBirth: null,
  }

  return (
    <Container>
      <Formik initialValues={initialValues}>
        <Form>
          <Form.Group bordered>
            <Form.InputRow
              name="username"
              title="Username"
              placeholder="Required"
              message="Must be 8 characters"
            />
            <Form.InputRow name="email" title="Email" placeholder="Required" />
            <Form.InputRow
              name="password"
              title="Password"
              placeholder="********"
              secureTextEntry
            />
          </Form.Group>
          <Form.Group bordered>
            <Form.InputRow
              name="firstName"
              title="First Name"
              placeholder="Required"
            />
            <Form.InputRow
              name="lastName"
              title="Last Name"
              placeholder="Required"
            />
            <Form.InputRow
              name="dateOfBirth"
              title="Date of Birth"
              placeholder="Required"
            />
          </Form.Group>
          <Form.Group>
            <Form.InputRow
              name="inviteCode"
              title="Invite Code"
              placeholder="Optional"
            />
          </Form.Group>
          <Form.SubmitHeader />
        </Form>
      </Formik>
    </Container>
  )
}

const Container = styled.View`
  flex: 1;
`

export default RegisterScreen
