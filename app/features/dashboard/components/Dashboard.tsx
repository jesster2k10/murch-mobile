import React from 'react'
import {Container, TextRow, Button, Query} from 'components'
import {graphql} from 'react-relay'
import styled from 'styled-components/native'
import DashboardListings from './DashboardListings'

const LISTINGS_QUERY = graphql`
  query DashboardListingsQuery {
    viewer {
      ...DashboardListings_viewer
    }
  }
`

const Dashboard = () => {
  return (
    <Container>
      <Header>
        <Button>Add a Listing</Button>
      </Header>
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
    </Container>
  )
}

const Header = styled.View`
  padding: ${({theme}) => theme.containerPadding}px;
  ${({theme}) => theme.borderBottom}
`

export default Dashboard
