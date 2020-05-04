import React from 'react'
import {graphql} from 'react-relay'
import {
  Query,
  Container,
  NavigationButtons,
  NavigationButton,
  UnAuthenticatedEmptyState,
} from 'components'
import {useNavigation} from '@react-navigation/native'
import routes from 'navigation/routes'
import {useAuthModal, useStore} from 'hooks'
import {observer} from 'mobx-react'
import User from '../components/User'

const ME_QUERY = graphql`
  query MeScreenQuery {
    user: viewer {
      ...User_user
    }

    viewer {
      ...User_viewer
    }
  }
`

const MeScreen = () => {
  const {setOptions} = useNavigation()
  const {
    auth: {signedIn},
  } = useStore()
  const modalProps = useAuthModal()

  setOptions({
    headerRight: () => (
      <NavigationButtons>
        <NavigationButton icon="settings" route={routes.main.settings} />
      </NavigationButtons>
    ),
  })

  if (!signedIn) {
    return <UnAuthenticatedEmptyState {...modalProps} icon="user" />
  }

  return (
    <Container>
      <Query query={ME_QUERY} fetchPolicy="store-and-network">
        {({error, props, retry}) => (
          <User
            user={props?.user}
            viewer={props?.viewer}
            retry={retry}
            loading={!props && !error}
            error={error}
          />
        )}
      </Query>
    </Container>
  )
}

export default observer(MeScreen)
