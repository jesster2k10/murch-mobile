import React, {useState} from 'react'
import {SafeAreaView} from 'react-native'
import styled from 'styled-components/native'
import NativeSearchBar from 'react-native-search-bar'
import {graphql} from 'react-relay'
// @ts-ignore
import {useTheme} from 'styled-components'
import {Fade, NavigationButton, Query} from 'components'
import ExploreCategories from './ExploreCategories'

const CATEGORIES_QUERY = graphql`
  query ExploreHeaderCategoriesQuery {
    categories(first: 100, parentCategoriesOnly: true) {
      ...ExploreCategories_categories
    }
  }
`

const ExploreHeader = () => {
  const {headings, background} = useTheme()
  const [focused, setFocused] = useState(false)
  return (
    <SafeAreaView style={{backgroundColor: background}}>
      <Header>
        <SearchBarContainer>
          <SearchBar
            placeholder="Search"
            searchBarStyle="minimal"
            tintColor={headings}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          <Cart visible={!focused} direction="right" useNativeDriver>
            <NavigationButton type="cart" />
          </Cart>
        </SearchBarContainer>
        <Query query={CATEGORIES_QUERY}>
          {({props}) => {
            if (!props) return null
            return <ExploreCategories categories={props.categories} />
          }}
        </Query>
      </Header>
    </SafeAreaView>
  )
}

const Header = styled.View`
  ${({theme}) => theme.borderBottom};
  background-color: ${({theme}) => theme.background};
`

const SearchBarContainer = styled.View`
  flex-direction: row;
  align-items: center;
`

const SearchBar = styled(NativeSearchBar)`
  flex: 1;
  height: 50px;
`

const Cart = styled(Fade)`
  padding-right: 10px;
`

export default ExploreHeader
