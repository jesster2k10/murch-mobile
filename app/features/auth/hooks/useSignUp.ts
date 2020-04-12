import {useCallback} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import selectors from '../store/selectors'
import actions from '../store/actions'

export default function useSignUp() {
  const dispatch = useDispatch()
  const values = useSelector(selectors.signUp.form)
  const onChangeValues: any = useCallback(
    (v: typeof values) => dispatch(actions.signUp.setFormValues(v)),
    [dispatch],
  )

  const checkForEmail = useCallback(
    (email: string) => dispatch(actions.identities.request(email)),
    [dispatch],
  )
  const emailExists = useSelector(selectors.identityExists)
  const checkForEmailLoading = useSelector(selectors.fetchIdentityLoading)

  return {
    dispatch,
    values,
    onChangeValues,
    checkForEmail,
    emailExists,
    checkForEmailLoading,
  }
}
