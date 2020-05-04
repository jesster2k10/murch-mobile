import React from 'react'
import {
  Container,
  NavigationButtons,
  NavigationButton,
  UnAuthenticatedEmptyState,
} from 'components'
import {useNavigation} from '@react-navigation/native'
import {routes} from 'navigation/routes'
import {useAuthModal, useStore} from 'hooks'
import {observer} from 'mobx-react'
import Dashboard from '../components/Dashboard'

const DashboardScreen = () => {
  const {setOptions} = useNavigation()
  const {auth: store} = useStore()
  const modalProps = useAuthModal()

  setOptions({
    headerRight: () => (
      <NavigationButtons>
        <NavigationButton icon="settings" route={routes.main.settings} />
      </NavigationButtons>
    ),
  })

  if (!store.signedIn) {
    return <UnAuthenticatedEmptyState {...modalProps} icon="message-square" />
  }

  return (
    <Container>
      <Dashboard />
    </Container>
  )
}

export default observer(DashboardScreen)
