import React from 'react'
import {Form} from 'components'
import styled from 'styled-components/native'
import {Formik} from 'formik'

const RegisterScreen = () => {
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
      <Formik onSubmit={console.log} initialValues={initialValues}>
        <Form>
          <Form.SubmitHeader leftType="close" />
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
