/* eslint-disable react/destructuring-assignment */
import React, {useEffect} from 'react'
import {ActivityIndicator} from 'react-native'
import {Container, ErrorState, Query} from 'components'
import {graphql} from 'relay-hooks'
import {useRoute, useNavigation} from '@react-navigation/native'
import {truncate} from 'utils/strings'
import styled from 'styled-components/native'
import EditListing from '../components/EditListing'

const LISTING_QUERY = graphql`
  query EditListingScreenQuery($listingId: ID!) {
    listing: node(id: $listingId) {
      ...EditListing_listing
    }
  }
`

const EditListingScreen = () => {
  // @ts-ignore
  const {params: {listingId, listing} = {}} = useRoute()
  const {setOptions} = useNavigation()
  useEffect(() => {
    setOptions({
      title: truncate(`Edit ${listing?.title}`, 35),
    })
  }, [listing])

  return (
    <Query query={LISTING_QUERY} variables={{listingId}}>
      {({props, error, retry}) => {
        if (props && props.listing) {
          return <EditListing listing={props.listing} />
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

export default EditListingScreen
