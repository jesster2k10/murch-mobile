import React, {useState, useEffect} from 'react'
import {useFormikContext} from 'formik'
import {Form} from 'components'
import api from 'store/api'

const RegisterUsernameForm = () => {
  const [loading, setLoading] = useState(false)
  const [exists, setExists] = useState(false)
  const {values, submitForm} = useFormikContext<any>()
  const {username} = values
  const config = {params: {username}}

  const checkForUsername = async () => {
    setLoading(true)
    try {
      const response = await api.get('/identities/username', config)
      const usernameExists = response.data?.identity?.exists ?? false
      setExists(usernameExists)
      if (!usernameExists) {
        submitForm()
      }
    } catch (error) {
      setExists(false)
      submitForm()
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    setExists(false)
  }, [values.username])

  return (
    <Form>
      <Form.Group
        title="Create a username"
        message="Your username can always be changed later.">
        <Form.InputRow
          name="username"
          message="Your username must not contain any spaces and cannot be longer than 30 characters"
          additionalError={exists ? 'This username has been taken' : ''}
          autoCapitalize="none"
        />
        <Form.Submit
          title="Next"
          loading={loading}
          onPress={checkForUsername}
        />
      </Form.Group>
    </Form>
  )
}

export default RegisterUsernameForm
