import React from 'react'
import {Container, Query, ErrorState} from 'components'
import {ActivityIndicator} from 'react-native'
import {graphql} from 'react-relay'
import styled from 'styled-components/native'
import CreateListing from '../components/create/CreateListing'

const CREATE_LISTING_QUERY = graphql`
  query CreateListingScreenQuery {
    viewer {
      ...CreateListing_viewer
    }
  }
`

const CreateListingScreen = () => {
  return (
    <Query query={CREATE_LISTING_QUERY}>
      {({props, error, retry}) => {
        if (props && props.viewer) {
          return <CreateListing viewer={props.viewer} />
        } else if (!props && error) {
          return <ErrorState message={error.message} retry={retry} />
        }

        return (
          <LoadingContainer>
            <ActivityIndicator />
          </LoadingContainer>
        )
      }}
    </Query>
  )
}

const LoadingContainer = styled(Container)`
  flex: 1;
  justify-content: center;
  align-items: center;
`

export default CreateListingScreen
