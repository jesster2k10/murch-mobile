import React, {useState, useEffect} from 'react'
import {Form} from 'components'
import {useFormikContext} from 'formik'
import api from 'services/api'

const RegisterEmailForm = () => {
  const [loading, setLoading] = useState(false)
  const [exists, setExists] = useState(false)
  const {values, submitForm, setFieldValue} = useFormikContext<any>()
  const {email} = values

  const checkForEmail = async () => {
    setLoading(true)
    try {
      let response = await api.get('/logins', {
        params: {email, type: 'email'},
      })
      const emailExists = response.data?.login?.exists ?? false
      response = await api.get('logins/suggested', {
        params: {email, type: 'suggested'},
      })
      const suggestion = response.data?.login?.suggestion
      setExists(emailExists)
      setFieldValue('username', suggestion)
      if (!emailExists) {
        submitForm()
      }
    } catch (error) {
      setExists(false)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    setExists(false)
  }, [values.email])

  return (
    <Form>
      <Form.InputRow
        name="email"
        title="What's your email address?"
        placeholder="Email"
        message="By continuing, you agree to our Terms of Use and confirm that you have read our Privacy Policy"
        additionalError={exists ? 'This email has been taken' : ''}
      />
      <Form.Submit title="Next" loading={loading} onPress={checkForEmail} />
    </Form>
  )
}

export default RegisterEmailForm
