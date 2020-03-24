import React from 'react'
import {Container, Query, ErrorState} from 'components'
import {ActivityIndicator, View} from 'react-native'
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
    <View style={{flex: 1}}>
      <Query query={CREATE_LISTING_QUERY}>
        {({props, loading, error, retry}) => {
          if (!loading) {
            return <CreateListing viewer={props?.viewer} />
          } else if (!props && error) {
            return (
              <LoadingContainer>
                <ActivityIndicator />
              </LoadingContainer>
            )
          }
        }}
      </Query>
    </View>
  )
}

const LoadingContainer = styled(Container)`
  flex: 1;
  justify-content: center;
  align-items: center;
`

export default CreateListingScreen
