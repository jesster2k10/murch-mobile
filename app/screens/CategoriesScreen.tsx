import React, {useEffect} from 'react'
import {
  Container,
  NavigationButtons,
  NavigationButton,
  Categories,
  CategoriesLoader,
} from 'components'
import {useNavigation} from '@react-navigation/native'
import {useCategories} from 'hooks'
import isEmpty from 'lodash/isEmpty'

const CategoriesScreen = () => {
  const {setOptions} = useNavigation()
  const {categories, loading, selection} = useCategories({level: 3})

  setOptions({
    headerLeft: () => (
      <NavigationButtons>
        <NavigationButton type="close" />
      </NavigationButtons>
    ),
  })

  useEffect(() => {
    setOptions({
      headerRight: () =>
        !isEmpty(selection) ? (
          <NavigationButtons>
            <NavigationButton type="done" />
          </NavigationButtons>
        ) : (
          <></>
        ),
    })
  }, [selection])

  console.log(categories)

  return (
    <Container>
      {loading && isEmpty(categories) ? (
        <CategoriesLoader />
      ) : (
        <Categories categories={categories} />
      )}
    </Container>
  )
}

export default CategoriesScreen
