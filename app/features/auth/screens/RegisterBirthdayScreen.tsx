import React from 'react'
import {Container, Form} from 'components'
import {Formik} from 'formik'
import moment from 'moment'
import {useNavigation} from '@react-navigation/native'
import * as yup from 'yup'
import routes from 'navigation/routes'
import {useStore} from 'hooks'
import {observer} from 'mobx-react'

const RegisterBirthdayScreenScreen = () => {
  const {
    auth: {signUpForm: values, setSignUpFormValues},
  } = useStore()
  const {navigate} = useNavigation()
  const maxDate = moment().subtract(16, 'years').toDate()
  const validationSchema = yup.object().shape({
    birthday: yup.date().required(),
  })

  const onSubmit = (formValues: typeof values) => {
    setSignUpFormValues(formValues)
    navigate(routes.auth.register.email)
  }

  return (
    <Container>
      <Formik
        validateOnMount
        validationSchema={validationSchema}
        onSubmit={onSubmit}
        initialValues={values}>
        <Form>
          <Form.ConfirmHeader type="close" />
          <Form.Group
            title="When's your birthday?"
            message="Your birthday won't be shown publicly">
            <Form.DatePickerRow
              name="birthday"
              placeholder="Birthday"
              message="You must be at least 16 years old to use this app"
              maxDate={maxDate}
            />
          </Form.Group>
          <Form.Submit title="Next" />
        </Form>
      </Formik>
    </Container>
  )
}

export default observer(RegisterBirthdayScreenScreen)
