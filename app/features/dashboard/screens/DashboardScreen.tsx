import React from 'react'
import {Container, NavigationButtons, NavigationButton} from 'components'
import {useNavigation} from '@react-navigation/native'
import {routes} from 'navigation/routes'
import Dashboard from '../components/Dashboard'

const DashboardScreen = () => {
  const {setOptions} = useNavigation()
  setOptions({
    headerRight: () => (
      <NavigationButtons>
        <NavigationButton icon="settings" route={routes.main.settings} />
      </NavigationButtons>
    ),
  })

  return (
    <Container>
      <Dashboard />
    </Container>
  )
}

export default DashboardScreen
