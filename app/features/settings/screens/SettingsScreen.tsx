import React from 'react'
import {ScrollView} from 'react-native'
import {NavigationButtons, NavigationButton, TextRow} from 'components'
import {useNavigation} from '@react-navigation/native'
import routes from 'navigation/routes'
import {OfferActions} from 'navigation/actions'
import {useColorScheme} from 'react-native-appearance'
import {useTheme} from 'styled-components'
import {useStore} from 'hooks'
import {observer} from 'mobx-react'
import {Container, Section} from '../components/Common'

const SettingsScreen = () => {
  const {setOptions, navigate} = useNavigation()
  const scheme = useColorScheme()
  const {background: backgroundColor} = useTheme()
  const {auth: store} = useStore()
  setOptions({
    headerLeft: () => (
      <NavigationButtons>
        <NavigationButton type="back" />
      </NavigationButtons>
    ),
  })

  return (
    <ScrollView style={{backgroundColor}}>
      <Container scheme={scheme}>
        <Section first>
          <TextRow
            title="Edit Profile"
            onPress={() => navigate(routes.me.editProfile)}
          />
          <TextRow title="Change Password" />
          <TextRow title="Change Email" />
          <TextRow title="Preferences" />
        </Section>
        <Section>
          <TextRow title="Notifications" />
          <TextRow
            title="Bookmarks"
            onPress={() => navigate(routes.main.bookmarks)}
          />
          <TextRow title="Orders" />
          <TextRow title="Offers" onPress={OfferActions.goToOffers} />
          <TextRow title="Addresses" />
          <TextRow title="Payment Methods" />
        </Section>
        <Section>
          <TextRow
            title="Dashboard"
            onPress={() => navigate(routes.settings.dashboard)}
          />
          <TextRow title="Shipping" />
          <TextRow title="Discounts" />
        </Section>
        <Section>
          <TextRow title="Interactions" />
          <TextRow title="Request Verification" />
          <TextRow title="Request Data" />
          <TextRow title="Blocked Accounts" />
        </Section>
        <Section>
          <TextRow title="About" />
          <TextRow title="Accessibility" />
          <TextRow
            title="Policies"
            onPress={() => navigate(routes.settings.policies)}
          />
        </Section>
        <Section>
          <TextRow title="Logout" onPress={() => store.logout()} />
        </Section>
      </Container>
    </ScrollView>
  )
}

export default observer(SettingsScreen)
