import React from 'react'
import {ActivityIndicator} from 'react-native'
import {graphql} from 'react-relay'
import {Container, Query, ErrorState} from 'components'
import styled from 'styled-components/native'
import Brands from '../components/Brands'

const BRANDS_QUERY = graphql`
  query BrandsScreenQuery {
    brands(query: "*", random: false, first: 30) {
      ...Brands_brands
    }
  }
`

const BrandsScreen = () => {
  return (
    <Container>
      <Query query={BRANDS_QUERY}>
        {({props, error, retry}) => {
          if (props && props.brands) {
            return <Brands brands={props.brands} />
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

const LoadingContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`

export default BrandsScreen
