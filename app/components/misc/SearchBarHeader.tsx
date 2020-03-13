import React, {useState} from 'react'
import styled from 'styled-components/native'
// @ts-ignore
import {useTheme} from 'styled-components'
import NativeSearchBar from 'react-native-search-bar'
import {Fade} from '../animation'
import {NavigationButton} from '../buttons'

const SearchBarHeader = (props: Partial<NativeSearchBar['props']>) => {
  const {headings} = useTheme()
  const [focused, setFocused] = useState(false)
  return (
    <SearchBarContainer>
      <ButtonContainer>
        <NavigationButton type="back" />
      </ButtonContainer>
      <SearchBar
        {...props}
        placeholder="Search"
        searchBarStyle="minimal"
        tintColor={headings}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        text="Stone island jacket"
      />
      <Cart visible={!focused} direction="right" useNativeDriver>
        <NavigationButton type="cart" />
      </Cart>
    </SearchBarContainer>
  )
}

const SearchBarContainer = styled.View`
  flex-direction: row;
  align-items: center;
`

const Cart = styled(Fade)`
  padding-right: 10px;
`

const SearchBar = styled(NativeSearchBar)`
  flex: 1;
  height: 50px;
`

const ButtonContainer = styled.View`
  padding-left: 8px;
  margin-right: -5px;
`

export default SearchBarHeader
