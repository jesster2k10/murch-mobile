import React, {useEffect, useCallback} from 'react'
import {Container, NavigationButtons, NavigationButton} from 'components'
import {useNavigation, useRoute} from '@react-navigation/native'
import {useDispatch, useSelector} from 'react-redux'
import isEmpty from 'lodash/isEmpty'
import selectors from '../store/selectors'
import actions from '../store/actions'
import Categories from '../components/Categories'
import CategoriesLoader from '../components/CategoriesLoader'

const CategoriesScreen = () => {
  const {setOptions} = useNavigation()
  const dispatch = useDispatch()
  const {params: {destination = ''} = {}} = useRoute<any>()
  const categories = useSelector(selectors.categories)
  const loading = useSelector(selectors.fetch.loading)
  const selection = useSelector(selectors.selected(destination))

  const fetchCategories = useCallback(
    () => dispatch(actions.fetch.request({level: 3})),
    [dispatch],
  )

  setOptions({
    headerLeft: () => (
      <NavigationButtons>
        <NavigationButton type="close" />
      </NavigationButtons>
    ),
  })

  useEffect(() => {
    fetchCategories()
  }, [])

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
