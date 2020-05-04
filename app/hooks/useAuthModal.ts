import {useEffect, useState} from 'react'
import {useNavigation} from '@react-navigation/native'
import useStore from './useStore'

export default function useAuthModal() {
  const {addListener} = useNavigation()
  const {auth: store} = useStore()
  const [authModalVisible, setAuthModalVisible] = useState(false)

  useEffect(() => {
    const unsubscribe = addListener('focus', () => {
      if (!store.signedIn) {
        setAuthModalVisible(true)
      }
    })
    return unsubscribe
  }, [store.signedIn])

  return {
    modalVisible: authModalVisible,
    onVisibilityChange: setAuthModalVisible,
  }
}
