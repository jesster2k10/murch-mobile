import {useSelector, useDispatch} from 'react-redux'
import {useCallback} from 'react'
import AuthActions from 'features/auth/store/actions'
import AuthSelectors from 'features/auth/store/selectors'

function useAuth() {
  const dispatch = useDispatch()
  const authHeaders = useSelector(AuthSelectors.authHeaders)
  const signInLoading = useSelector(AuthSelectors.signIn.loading)
  const signInError = useSelector(AuthSelectors.signIn.error)
  const signedIn = useSelector(AuthSelectors.signedIn)
  const signIn = useCallback(
    (email: string, password: string) => {
      dispatch(AuthActions.signIn.request({email, password}))
    },
    [dispatch],
  )

  return {signIn, signInLoading, signInError, authHeaders, signedIn}
}

export default useAuth
