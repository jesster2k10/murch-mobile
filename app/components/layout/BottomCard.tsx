import React from 'react'
import {Platform, View, TouchableOpacity} from 'react-native'
import {NavigationButton} from 'components/buttons'
import styled, {css} from 'styled-components/native'
import {Text} from 'components/typography'
import isEmpty from 'lodash/isEmpty'

interface BottomCardProps {
  children: React.ReactNode
  title?: string
  borderedHeader?: boolean
  onTitlePress?: () => void
}

const BottomCard = ({
  children,
  title,
  borderedHeader = true,
  onTitlePress,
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
            {title && (
              <Touchable
                onPress={onTitlePress}
                activeOpacity={onTitlePress ? 0.8 : 1}>
                <Title>{title}</Title>
              </Touchable>
            )}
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
  flex: 1;
`

const IndicatorContainer = styled.View`
  align-items: center;
  margin-bottom: 5px;
  margin-top: -5px;
`

const Indicator = styled.View`
  width: 35px;
  height: 4px;
  background-color: ${({theme}) => theme.extraLightGray};
  border-radius: 100px;
  margin-bottom: 10px;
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
  flex: 1;
  margin-left: -${({theme}) => theme.containerPadding}px;
  margin-right: -${({theme}) => theme.containerPadding}px;
`

const Title = styled(Text)<any>`
  font-size: 15px;
  align-items: center;
  text-align: center;
  font-family: ${({theme}) => theme.fonts.medium};
`

const Touchable = styled.TouchableOpacity`
  flex: 1;
`

export default BottomCard
