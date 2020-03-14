import React from 'react'
import {graphql} from 'react-relay'
import {Container, Query, NavigationButtons, NavigationButton} from 'components'
import {useNavigation} from '@react-navigation/native'
import CategoriesList from '../components/CategoriesList'

const CATEGORIES_QUERY = graphql`
  query CategoriesScreenQuery {
    categories(first: 100, parentCategoriesOnly: true) {
      ...CategoriesList_categories
    }
  }
`

const CategoriesScreen = () => {
  const {setOptions} = useNavigation()

  setOptions({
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
          <CategoriesList
            loading={!error && !props}
            categories={props && props.categories}
            error={error}
            retry={retry}
          />
        )}
      </Query>
    </Container>
  )
}

export default CategoriesScreen
