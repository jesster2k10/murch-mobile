import React, { useEffect } from 'react'
import {Container, Query} from 'components'
import {graphql} from 'react-relay'
import {useRoute, useNavigation} from '@react-navigation/native'
import Listings from '../components/list/Listings'

const LISTINGS_QUERY = graphql`
  query ListingCategoryScreenQuery($categoryId: ID!) {
    category: node(id: $categoryId) {
      ... on Category {
        ...Listings_category
      }
    }
  }
`

const ListingCategoryScreen = () => {
  const {setOptions} = useNavigation()
  const {params: {category = {}, categoryId = ''} = {}} = useRoute<any>()

  useEffect(() => {
    setOptions({
      title: category?.name,
    })
  }, [category])

  return (
    <Container>
      <Query query={LISTINGS_QUERY} variables={{categoryId}}>
        {({props, error, retry}) => {
          console.log(props)
          return (
            <Listings
              category={props && props.category}
              loading={!props && !error}
              error={error}
              retry={retry}
            />
          )
        }}
      </Query>
    </Container>
  )
}

export default ListingCategoryScreen
