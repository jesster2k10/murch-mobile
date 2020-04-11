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
    (login: string, password: string) => {
      dispatch(AuthActions.signIn.request({login, password}))
    },
    [dispatch],
  )

  const resetPassword = useCallback(
    (login: string) => dispatch(AuthActions.resetPassword.request({login})),
    [dispatch],
  )
  const resetPasswordLoading = useSelector(AuthSelectors.resetPassword.loading)

  return {
    signIn,
    signInLoading,
    signInError,
    authHeaders,
    signedIn,
    resetPassword,
    resetPasswordLoading,
  }
}

export default useAuth
