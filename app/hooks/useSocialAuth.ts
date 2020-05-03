import {useCallback} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import actions from 'features/auth/store/actions'
import selectors from 'features/auth/store/selectors'

export default function useSocialAuth(provider: SocialProvider) {
  const dispatch = useDispatch()
  const signIn = useCallback(
    () => dispatch(actions.socialSignIn.request({provider})),
    [dispatch],
  )
  const loading = useSelector(selectors.socialSignIn.loading(provider))
  const error = useSelector(selectors.socialSignIn.error(provider))

  return {
    signIn,
    loading,
    error,
  }
}
