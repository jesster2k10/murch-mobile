import React from 'react'
import {Container, Query, ErrorState} from 'components'
import {ActivityIndicator} from 'react-native'
import {graphql} from 'react-relay'
import {useRoute} from '@react-navigation/native'
import styled from 'styled-components/native'
import EditMedia from '../components/edit/EditMedia'

const EDIT_MEDIA_QUERY = graphql`
  query EditMediaScreenQuery($listingId: ID!) {
    listing: node(id: $listingId) {
      ...EditMedia_listing
    }
  }
`

const EditMediaScreen = () => {
  // @ts-ignore
  const {params: {listingId} = {}} = useRoute()

  return (
    <Query query={EDIT_MEDIA_QUERY} variables={{listingId}}>
      {({props, error, retry}) => {
        if (props && props.listing) {
          return <EditMedia listing={props.listing} />
        } else if (error) {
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
  justify-content: center;
`

export default EditMediaScreen
