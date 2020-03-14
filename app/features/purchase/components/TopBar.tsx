import React from 'react'
import {View} from 'react-native'
import {NavigationButton, Text} from 'components'
import {Purchase_listing} from 'generated/Purchase_listing.graphql'
import styled from 'styled-components/native'

interface TopBarProps {
  listing: Purchase_listing
  children?: React.ReactNode
  left?: React.ReactNode
}

const TopBar = ({listing, children, left}: TopBarProps) => {
  return (
    <Header>
      {left || <NavigationButton type="close" />}
      <Title>{listing.title}</Title>
      {children || <View />}
    </Header>
  )
}

const Header = styled.View`
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 10px;
  ${({theme}) => theme.borderBottom}
`

const Title = styled(Text)`
  font-size: 15;
`
export default TopBar
