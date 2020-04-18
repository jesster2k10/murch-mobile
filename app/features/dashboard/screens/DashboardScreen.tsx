import React from 'react'
import {
  Container,
  NavigationButtons,
  NavigationButton,
  UnAuthenticatedEmptyState,
} from 'components'
import {useNavigation} from '@react-navigation/native'
import {routes} from 'navigation/routes'
import {useAuthModal, useAuth} from 'hooks'
import Dashboard from '../components/Dashboard'

const DashboardScreen = () => {
  const {setOptions} = useNavigation()
  const {signedIn} = useAuth()
  const modalProps = useAuthModal()

  setOptions({
    headerRight: () => (
      <NavigationButtons>
        <NavigationButton icon="settings" route={routes.main.settings} />
      </NavigationButtons>
    ),
  })

  if (!signedIn) {
    return <UnAuthenticatedEmptyState {...modalProps} icon="message-square" />
  }

  return (
    <Container>
      <Dashboard />
    </Container>
  )
}

export default DashboardScreen
