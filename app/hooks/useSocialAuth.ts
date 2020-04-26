import {SocialService} from 'services'
import {useState, useCallback} from 'react'
import {Alert} from 'react-native'
import useAuth from './useAuth'

export default function useSocialAuth(provider: OmniauthProvider) {
  const {signedIn} = useAuth()
  const [loading, setLoading] = useState(false)
  const service = new SocialService(
    provider,
    signedIn ? 'link-account' : 'create-account',
  )
  const signIn = useCallback(async () => {
    setLoading(true)

    try {
      await service.presentLogin()
    } catch (error) {
      Alert.alert(
        'Failed to Sign In',
        `Unable to sign in at this time. [Error: ${error}]`,
      )
    } finally {
      setLoading(false)
    }
  }, [])

  return {signIn, loading}
}
