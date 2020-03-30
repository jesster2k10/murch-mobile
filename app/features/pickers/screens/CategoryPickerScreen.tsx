import React from 'react'
import {Container, Query, NavigationButtons, NavigationButton} from 'components'
import {graphql} from 'react-relay'
import {useNavigation} from '@react-navigation/native'
import Categories from '../components/Categories'

const CATEGORIES_QUERY = graphql`
  query CategoryPickerScreenQuery {
    categories(where: {parentsOnly: true}) {
      ...Categories_categories
    }
  }
`

const CategoryPickerScreen = () => {
  const {setOptions} = useNavigation()
  setOptions({
    title: 'Categories',
    headerLeft: () => (
      <NavigationButtons>
        <NavigationButton type="close" />
      </NavigationButtons>
    ),
  })

  return (
    <Container>
      <Query query={CATEGORIES_QUERY}>
        {({props, error, retry}) => (
          <Categories
            categories={props && props.categories}
            error={error}
            retry={retry}
          />
        )}
      </Query>
    </Container>
  )
}

export default CategoryPickerScreen
