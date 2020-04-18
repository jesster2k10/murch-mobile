import React from 'react'
import {Container} from '../layout'
import {EmptyState, EmptyStateProps} from '../states'
import AuthModal from './AuthModal'

type UnAuthenticatedEmptyStateProps = EmptyStateProps & {
  modalVisible: boolean
  onVisibilityChange: (visible: boolean) => void
}

const UnAuthenticatedEmptyState = ({
  modalVisible,
  onVisibilityChange,
  ...emptyStateProps
}: UnAuthenticatedEmptyStateProps) => {
  return (
    <Container>
      <AuthModal
        visible={modalVisible}
        onClose={() => onVisibilityChange(false)}
      />
      <EmptyState
        title="Sign Up to Continue"
        message="You need to sign up in order to view this screen"
        actionTitle="Sign Up"
        {...emptyStateProps}
        action={() => onVisibilityChange(true)}
      />
    </Container>
  )
}

export default UnAuthenticatedEmptyState
