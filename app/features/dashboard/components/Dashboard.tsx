import React from 'react'
import {TextRow, Button, Query} from 'components'
import {graphql} from 'react-relay'
import styled from 'styled-components/native'
import {ScrollView} from 'react-native-gesture-handler'
import {useNavigation} from '@react-navigation/native'
import routes from 'navigation/routes'
import DashboardListings from './DashboardListings'
import DashboardNotifications from './DashboardNotifications'

const LISTINGS_QUERY = graphql`
  query DashboardListingsQuery {
    viewer {
      ...DashboardListings_viewer
    }
  }
`

const NOTIFICATIONS_QUERY = graphql`
  query DashboardNotificationsQuery {
    viewer {
      ...DashboardNotifications_viewer
    }
  }
`

const Dashboard = () => {
  const {navigate} = useNavigation()
  return (
    <ScrollView>
      <Header>
        <Button onPress={() => navigate(routes.listing.create)}>
          Add a Listing
        </Button>
      </Header>
      <Query query={NOTIFICATIONS_QUERY}>
        {({props, error}) => (
          <DashboardNotifications
            viewer={props && props.viewer}
            loading={!error && !props}
          />
        )}
      </Query>
      <TextRow title="Analytics" />
      <TextRow title="Disputes" />
      <Query query={LISTINGS_QUERY}>
        {({props, error}) => (
          <DashboardListings
            viewer={props && props.viewer}
            loading={!error && !props}
          />
        )}
      </Query>
    </ScrollView>
  )
}

const Header = styled.View`
  padding: ${({theme}) => theme.containerPadding}px;
  ${({theme}) => theme.borderBottom}
`

export default Dashboard
