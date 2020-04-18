import {useEffect, useState} from 'react'
import {useNavigation} from '@react-navigation/native'
import useAuth from './useAuth'

export default function useAuthModal() {
  const {addListener} = useNavigation()
  const {signedIn} = useAuth()
  const [authModalVisible, setAuthModalVisible] = useState(false)

  useEffect(() => {
    const unsubscribe = addListener('focus', () => {
      if (!signedIn) {
        setAuthModalVisible(true)
      }
    })
    return unsubscribe
  }, [signedIn])

  return {
    modalVisible: authModalVisible,
    onVisibilityChange: setAuthModalVisible,
  }
}
