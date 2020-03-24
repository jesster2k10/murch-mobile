import React from 'react'
import {Platform, View} from 'react-native'
import {NavigationButton} from 'components/buttons'
import styled, {css} from 'styled-components/native'
import {Text} from 'components/typography'

interface BottomCardProps {
  children: React.ReactNode
  title?: string
  borderedHeader?: boolean
}

const BottomCard = ({
  children,
  title,
  borderedHeader = true,
}: BottomCardProps) => {
  return (
    <Panel>
      {Platform.OS === 'ios' && (
        <IndicatorContainer>
          <Indicator />
        </IndicatorContainer>
      )}
      {(title || Platform.OS === 'android') && (
        <>
          <Header bordered={borderedHeader}>
            {Platform.OS === 'android' && <NavigationButton type="close" />}
            {title && <Title>{title}</Title>}
            {Platform.OS === 'android' && <View style={{width: 20}}></View>}
          </Header>
        </>
      )}
      <Content>{children}</Content>
    </Panel>
  )
}

const Panel = styled.View`
  background-color: white;
  flex-direction: column;
  border-radius: 10px;
  padding-bottom: ${({theme}) => theme.ifIphoneX(90, 66)};
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  padding-top: ${({theme}) => theme.containerPadding}px;
  min-height: ${({theme}) => theme.screenHeight * 0.3};
`

const IndicatorContainer = styled.View`
  align-items: center;
  margin-bottom: 5px;
  margin-top: -5px;
`

const Indicator = styled.View`
  width: 50px;
  height: 4px;
  background-color: ${({theme}) => theme.extraLightGray};
  border-radius: 100px;
  margin-top: -5px;
  margin-bottom: 5px;
`

const Header = styled.View<any>`
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 10px;
  align-items: center;
  ${({bordered, theme}) =>
    bordered &&
    css`
      padding-bottom: 10px;
      ${theme.borderBottom}
      margin-bottom: 0;
      margin-left: -${theme.containerPadding}px;
      margin-right: -${theme.containerPadding}px;
      padding-left: ${theme.containerPadding}px;
      padding-right: ${theme.containerPadding}px;
    `}
`

const Content = styled.View`
  margin-left: -${({theme}) => theme.containerPadding}px;
  margin-right: -${({theme}) => theme.containerPadding}px;
`

const Title = styled(Text)`
  font-size: 15px;
  flex: 1;
  align-items: center;
  text-align: center;
`

export default BottomCard
