import React, {useEffect} from 'react'
import {Text} from 'react-native'
import {Container, Query} from 'components'
import {useNavigation} from '@react-navigation/native'
import ExplorePageList from '../components/ExplorePageList'
import {graphql} from 'react-relay'

const EXPLORE_QUERY = graphql`
  query ExplorePageScreenQuery($categoryId: ID!) {
    category: node(id: $categoryId) {
      ... on Category {
        ...ExplorePageList_category
      }
    }
  }
`

const ExplorePageScreen = ({route}: any) => {
  const {setOptions} = useNavigation()
  const {
    params: {category, categoryId} = {category: {}, categoryId: ''},
  } = route

  useEffect(() => {
    setOptions({title: category?.name})
  }, [category])

  return (
    <Container>
      <Query query={EXPLORE_QUERY} variables={{categoryId}}>
        {({props, error, retry}) => {
          return (
            <ExplorePageList
              error={error}
              retry={retry}
              category={props && props.category}
            />
          )
        }}
      </Query>
    </Container>
  )
}

export {ExplorePageScreen}
