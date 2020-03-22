import React from 'react'
import {ActivityIndicator} from 'react-native'
import {Container, ErrorState, Query} from 'components'
import {graphql} from 'relay-hooks'
import {useRoute} from '@react-navigation/native'
import styled from 'styled-components/native'
import EditVariant from '../components/edit/EditVariant'

const VARIANT_QUERY = graphql`
  query EditVariantScreenQuery($variantId: ID!) {
    variant: node(id: $variantId) {
      ...EditVariant_variant
    }
  }
`

const EditVariantScreen = () => {
  // @ts-ignore
  const {params: {variantId} = {}} = useRoute()

  return (
    <Query query={VARIANT_QUERY} variables={{variantId}}>
      {({props, error, retry}) => {
        if (props && props.variant) {
          return <EditVariant variant={props.variant} />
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

export default EditVariantScreen
