import React, {useEffect} from 'react'
import {
  Container,
  Categories,
  CategoriesLoader,
  NavigationButtons,
  NavigationButton,
} from 'components'
import {useNavigation} from '@react-navigation/native'
import {useCategories} from 'hooks'
import isEmpty from 'lodash/isEmpty'
import styled from 'styled-components/native'
import {Title, Message} from '../components/Common'

const PersonalizeCategoriesScreen = () => {
  const {setOptions} = useNavigation()
  const {loading, categories, selection} = useCategories({
    level: 3,
    destination: 'personalize',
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

  return (
    <Container>
      {loading && isEmpty(categories) ? (
        <CategoriesLoader />
      ) : (
        <>
          <Header>
            <Title>What are you interested in?</Title>
            <Message>Select one or more categories that interest you</Message>
          </Header>
          <Categories categories={categories} />
        </>
      )}
    </Container>
  )
}

const Header = styled.View`
  flex-direction: column;
  margin-bottom: 15px;
  margin-top: 15px;
`

export {PersonalizeCategoriesScreen}
