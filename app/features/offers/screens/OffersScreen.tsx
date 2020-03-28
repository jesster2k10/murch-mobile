import React, {useState, useCallback} from 'react'
import {
  Container,
  Query,
  NavigationButtons,
  NavigationButton,
  renderTabBar,
} from 'components'
import {graphql} from 'react-relay'
import {useNavigation} from '@react-navigation/native'
import {TabView} from 'react-native-tab-view'
import {metrics} from 'theme'
import OfferList from '../components/OfferList'

const OFFERS_QUERY = graphql`
  query OffersScreenScreenQuery($filter: OfferFilter) {
    viewer {
      ...OfferList_viewer @arguments(filter: $filter)
    }
  }
`

const routes = [
  {key: 'sent', title: 'Sent', filter: 'SENT'},
  {key: 'received', title: 'Received', filter: 'RECEIVED'},
]

const OffersScreenScreen = () => {
  const {setOptions} = useNavigation()
  const [index, onIndexChange] = useState(0)
  setOptions({
    title: 'Offers',
    headerLeft: () => (
      <NavigationButtons>
        <NavigationButton type="back" />
      </NavigationButtons>
    ),
  })

  const renderScene = useCallback(
    ({route: {key, filter}}: any) => (
      <Query query={OFFERS_QUERY} variables={{filter}} key={key}>
        {({props, error, retry}) => (
          <OfferList
            viewer={props && props.viewer}
            loading={!props && !error}
            retry={retry}
            error={error}
            type={key}
          />
        )}
      </Query>
    ),
    [],
  )

  return (
    <Container>
      <TabView
        navigationState={{index, routes}}
        renderScene={renderScene}
        renderTabBar={renderTabBar}
        onIndexChange={onIndexChange}
        initialLayout={{
          width: metrics.screenWidth,
          height: metrics.screenHeight,
        }}
      />
    </Container>
  )
}

export default OffersScreenScreen
