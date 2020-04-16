import React from 'react'
import {Container, Form} from 'components'
import {Formik} from 'formik'
import * as yup from 'yup'
import {SignUpMutation} from 'mutations'
import ProgressHUD from '@jesster2k10/rn-progress-hud'
import {Alert} from 'react-native'
import {useNavigation} from '@react-navigation/native'
import useSignUp from '../hooks/useSignUp'

const RegisterPasswordScreenScreen = () => {
  const {values, onChangeValues} = useSignUp()
  const {navigate} = useNavigation()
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
  const [signUp, {data}] = SignUpMutation.useMutation()

  const onSubmit = (formValues: typeof values) => {
    ProgressHUD.show()
    onChangeValues(formValues)
    signUp({
      variables: formValues,
      onCompleted: () => {
        ProgressHUD.show('success')
        navigate('Root')
      },
      onError: (error) => {
        ProgressHUD.show(null, 'error')
        Alert.alert(
          'Failed to sign up',
          'Unable to sign up at this time. Please try again later',
        )
      },
    })
  }

  return (
    <Container>
      <Formik
        validateOnMount
        validateOnChange
        validationSchema={validationSchema}
        onSubmit={onSubmit}
        initialValues={values}>
        <Form>
          <Form.ErrorMessages messages={data?.signUp?.errors?.fullMessages} />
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

export default RegisterPasswordScreenScreen
