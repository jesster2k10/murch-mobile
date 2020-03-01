import React from 'react'
import {StyleSheet, SectionList} from 'react-native'
import {
  Container,
  Bold,
  Row,
  NavigationButtons,
  NavigationButton,
} from 'components'
import {preferences, Preference} from 'lib/static/preferences'
import {metrics} from 'theme'
import {ifIphoneX} from 'react-native-iphone-x-helper'
import {useNavigation, StackActions} from '@react-navigation/native'
import {routes} from 'navigation/routes'

const PreferencesScreen = () => {
  const navigation = useNavigation()
  const handlePress = ({action, target, title, push}: Preference) => {
    if (action && target) {
      switch (action) {
        case 'screen':
          if (push) {
            return navigation.dispatch(StackActions.push(target))
          }
          return navigation.navigate(target)
        default:
          return navigation.navigate(routes.main.webView, {
            target,
            title,
          })
      }
    }
  }

  navigation.setOptions({
    headerLeft: () => (
      <NavigationButtons>
        <NavigationButton type="back" />
      </NavigationButtons>
    ),
  })

  return (
    <Container>
      <SectionList
        sections={preferences}
        renderItem={({item}) => (
          <Row title={item.title} onPress={() => handlePress(item)} />
        )}
        renderSectionHeader={({section: {title}}) => (
          <Bold style={styles.sectionHeader}>{title}</Bold>
        )}
        contentContainerStyle={styles.content}
      />
    </Container>
  )
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingLeft: metrics.containerPadding,
    paddingBottom: ifIphoneX(40, 20),
  },
  section: {
    marginTop: 20,
  },
  sectionHeader: {
    paddingVertical: 15,
    backgroundColor: 'white',
  },
})

export default PreferencesScreen
