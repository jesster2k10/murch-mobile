import React, {useEffect} from 'react'
import {useNavigation, useRoute} from '@react-navigation/native'
import {NavigationButton, NavigationButtons, Container, Query} from 'components'
import {graphql} from 'react-relay'
import Category from '../components/Category'

const CATEGORY_QUERY = graphql`
  query CategoryScreenQuery($categoryId: ID!) {
    category: node(id: $categoryId) {
      ... on Category {
        ...Category_category
      }
    }
  }
`

const CategoryScreen = () => {
  const {setOptions} = useNavigation()
  // @ts-ignore
  const {params: {category = {}, categoryId} = {}} = useRoute()

  useEffect(() => {
    setOptions({
      title: category?.name,
    })
  }, [category])

  setOptions({
    headerLeft: () => (
      <NavigationButtons>
        <NavigationButton type="back" />
      </NavigationButtons>
    ),
  })

  return (
    <Container>
      <Query query={CATEGORY_QUERY} variables={{categoryId}}>
        {({props, error, retry}) => (
          <Category
            loading={!props && !error}
            category={props && props.category}
            error={error}
            retry={retry}
          />
        )}
      </Query>
    </Container>
  )
}

export default CategoryScreen
