import {GoogleSignin, statusCodes} from '@react-native-community/google-signin'
import {LoginManager, AccessToken} from 'react-native-fbsdk'

type SignInData = {
  status: 'success' | 'cancelled' | 'error' | 'in_progress'
  error?: string
  accessToken?: string | null
}

class SocialService {
  constructor(protected readonly provider: SocialProvider) {}

  private scopes = {
    facebook: ['email', 'public_profile', 'user_birthday'],
  }

  presentLogin = async (): Promise<SignInData> => {
    let data: SignInData

    switch (this.provider) {
      case 'facebook':
        data = await this.presentFacebookLogin()
        break
      case 'google':
        data = await this.presentGoogleLogin()
        break
    }

    console.log(data)

    return data
  }

  private presentGoogleLogin = async (): Promise<SignInData> => {
    try {
      await GoogleSignin.hasPlayServices()
      const {idToken} = await GoogleSignin.signIn()
      return {status: 'success', accessToken: idToken}
    } catch (error) {
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        return {status: 'cancelled'}
      } else if (error.code === statusCodes.IN_PROGRESS) {
        return {status: 'in_progress'}
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        return {status: 'error', error: 'Play services are not available'}
      }

      return {status: 'error', error: error.message}
    }
  }

  private presentFacebookLogin = async (): Promise<SignInData> => {
    try {
      const result = await LoginManager.logInWithPermissions(
        this.scopes.facebook,
      )

      if (result.isCancelled) {
        return {status: 'cancelled'}
      }

      const accessToken = await AccessToken.getCurrentAccessToken()
      return {status: 'success', accessToken: accessToken?.accessToken}
    } catch (error) {
      return {status: 'error', error}
    }
  }
}

export default SocialService
