import React, {useCallback, useEffect} from 'react'
import {Form} from 'components'
import {useFormikContext} from 'formik'
import {observer} from 'mobx-react'
import {useStore} from 'hooks'
import {SignUpForm} from 'stores/registration'

const RegisterEmailForm = () => {
  const {registration: store} = useStore()
  const {values, submitForm, setFieldValue} = useFormikContext<SignUpForm>()
  const {state, emailExists} = store

  const checkForEmail = useCallback(
    () => store.checkIfEmailExists(values.email),
    [values.email],
  )

  useEffect(() => {
    store.resetEmailExists()
  }, [values.email])

  useEffect(() => {
    if (state.fetchSuggestion === 'success' && !emailExists) {
      setFieldValue('username', store.suggestedUsername)
      submitForm()
    }
  }, [state.fetchSuggestion])

  return (
    <Form>
      <Form.InputRow
        name="email"
        title="What's your email address?"
        placeholder="Email"
        message="By continuing, you agree to our Terms of Use and confirm that you have read our Privacy Policy"
        additionalError={store.emailExists ? 'This email has been taken' : ''}
      />
      <Form.Submit
        title="Next"
        loading={store.state.checkForEmail === 'pending'}
        onPress={checkForEmail}
      />
    </Form>
  )
}

export default observer(RegisterEmailForm)
