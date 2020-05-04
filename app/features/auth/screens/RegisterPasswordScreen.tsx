import React from 'react'
import {Container, Form} from 'components'
import {Formik} from 'formik'
import * as yup from 'yup'
import {useStore} from 'hooks'
import {observer} from 'mobx-react'

const RegisterPasswordScreenScreen = () => {
  const {
    registration: {signUp, setValues, values: initialValues, errorMessages},
  } = useStore()
  const validationSchema = yup.object().shape({
    password: yup
      .string()
      .matches(/\W/, 'Your password must include a special character')
      .matches(/\d/, 'Your password must include a number')
      .matches(
        /\.*[A-Z]+.*/,
        'Your password must include a uppercase character',
      )
      .min(8, 'Your password must be at least 8 characters')
      .required('This field is required'),
  })

  const handleSubmit = (values: typeof initialValues) => {
    setValues(values)
    signUp()
  }

  return (
    <Container>
      <Formik
        validateOnMount
        validateOnChange
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        initialValues={initialValues}>
        <Form>
          <Form.ErrorMessages messages={errorMessages} />
          <Form.Group
            title="Create a Password"
            message="Your password must be at least 8 characters, include an uppercase characer, special character and a number">
            <Form.InputRow
              name="password"
              placeholder="Password"
              secureTextEntry
              message="Make this as secure as possible and avoid reusing existings passwords"
            />
          </Form.Group>
          <Form.Submit title="Sign Up" theme="dark" />
        </Form>
      </Formik>
    </Container>
  )
}

export default observer(RegisterPasswordScreenScreen)
