import {useSelector, useDispatch} from 'react-redux'
import {useCallback, useState} from 'react'
import AuthActions from 'features/auth/store/actions'
import AuthSelectors from 'features/auth/store/selectors'
import api from 'services/api'
import isEmpty from 'lodash/isEmpty'

function useAuth() {
  const [fetchCurrentUserLoading, setFetchCurrentUserLoading] = useState(false)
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
  const onboarded = useSelector(AuthSelectors.onboarded)

  const resetPassword = useCallback(
    (login: string) => dispatch(AuthActions.resetPassword.request({login})),
    [dispatch],
  )
  const resetPasswordLoading = useSelector(AuthSelectors.resetPassword.loading)
  const fetchCurrentUser = useCallback(async () => {
    setFetchCurrentUserLoading(true)
    const {data} = await api.get('/me').catch((e) => e)
    const user = data?.user
    if (!isEmpty(user)) {
      dispatch(AuthActions.setCurrentUser({user}))
    }
    setFetchCurrentUserLoading(false)
  }, [dispatch])

  const signOut = useCallback(() => dispatch(AuthActions.logout.request()), [
    dispatch,
  ])

  return {
    signIn,
    signInLoading,
    signInError,
    authHeaders,
    signedIn,
    resetPassword,
    resetPasswordLoading,
    fetchCurrentUserLoading,
    fetchCurrentUser,
    onboarded,
    signOut,
  }
}

export default useAuth
