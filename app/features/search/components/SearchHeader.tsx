import React from 'react'
import {SafeAreaView} from 'react-native'
import styled from 'styled-components/native'
// @ts-ignore
import {useTheme} from 'styled-components'
import {SearchBarHeader} from 'components'

const ExploreHeader = () => {
  const {background} = useTheme()
  return (
    <SafeAreaView style={{backgroundColor: background}}>
      <Header>
        <SearchBarHeader />
      </Header>
    </SafeAreaView>
  )
}

const Header = styled.View`
  ${({theme}) => theme.borderBottom};
  background-color: ${({theme}) => theme.background};
`

export default ExploreHeader
