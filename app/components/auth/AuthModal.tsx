import React from 'react'
import Modal from 'react-native-modal'
import {StyleSheet} from 'react-native'
import {useTheme} from 'styled-components'
import AuthModalContent from './AuthModalContent'

interface AuthModalProps {
  visible: boolean
  onClose: () => void
}

const AuthModal = ({visible, onClose}: AuthModalProps) => {
  const {screenWidth} = useTheme()
  const height = screenWidth * 1.2

  return (
    <Modal
      isVisible={visible}
      style={styles.modal}
      backdropOpacity={0.4}
      onBackdropPress={onClose}>
      <AuthModalContent
        title="Sign Up to Continue"
        height={height}
        swipeable={false}
        onClose={onClose}
        showClose
        target="authModal"
      />
    </Modal>
  )
}

const styles = StyleSheet.create({
  modal: {
    margin: 0,
    justifyContent: 'flex-end',
  },
})

export default AuthModal
