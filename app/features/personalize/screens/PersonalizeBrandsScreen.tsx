import React from 'react'
import {ActivityIndicator} from 'react-native'
import {graphql} from 'react-relay'
import {Container, Query, ErrorState} from 'components'
import styled from 'styled-components/native'
import PersonalizeBrands from '../components/PersonalizeBrands'

const BRANDS_QUERY = graphql`
  query PersonalizeBrandsScreenQuery {
    ...PersonalizeBrands_query
  }
`

const PersonalizeBrandsScreen = () => {
  return (
    <Container>
      <Query query={BRANDS_QUERY}>
        {({props, error, retry}) => {
          if (props) {
            return <PersonalizeBrands query={props} />
          } else if (error && !props) {
            return <ErrorState message={error.message} retry={retry} />
          } else {
            return (
              <LoadingContainer>
                <ActivityIndicator />
              </LoadingContainer>
            )
          }
        }}
      </Query>
    </Container>
  )
}

const LoadingContainer = styled(Container)`
  flex: 1;
  justify-content: center;
  align-items: center;
`

export {PersonalizeBrandsScreen}
