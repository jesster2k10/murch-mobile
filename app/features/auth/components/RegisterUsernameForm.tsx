import React, {useEffect, useCallback} from 'react'
import {useFormikContext} from 'formik'
import {Form} from 'components'
import {observer} from 'mobx-react'
import {useStore} from 'hooks'
import {SignUpForm} from 'stores/registration'

const RegisterUsernameForm = () => {
  const {registration: store} = useStore()
  const {state, usernameExists} = store
  const {values, submitForm, setFieldValue} = useFormikContext<SignUpForm>()

  const checkForUsername = useCallback(
    () => store.checkIfUsernameExists(values.username),
    [values.username],
  )

  useEffect(() => {
    store.resetUsernameExists()
  }, [values.username])

  useEffect(() => {
    if (state.checkForUsername === 'success' && !usernameExists) {
      submitForm()
    }
  }, [state.checkForUsername])

  useEffect(() => {
    setFieldValue('username', store.suggestedUsername)
  }, [])

  return (
    <Form>
      <Form.Group
        title="Create a username"
        message="Your username can always be changed later.">
        <Form.InputRow
          name="username"
          message="Your username must not contain any spaces and cannot be longer than 30 characters"
          additionalError={usernameExists ? 'This username has been taken' : ''}
          autoCapitalize="none"
        />
        <Form.Submit
          title="Next"
          loading={state.checkForUsername === 'pending'}
          onPress={checkForUsername}
        />
      </Form.Group>
    </Form>
  )
}

export default observer(RegisterUsernameForm)
