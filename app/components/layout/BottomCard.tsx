import React from 'react'
import {Platform, View, StyleProp, ViewStyle} from 'react-native'
import {NavigationButton} from 'components/buttons'
import styled, {css} from 'styled-components/native'
import {Text} from 'components/typography'

export interface BottomCardProps {
  children: React.ReactNode
  title?: string
  borderedHeader?: boolean
  onTitlePress?: () => void
  style?: any
  height?: number
  showClose?: boolean
  swipeable?: boolean
  onClose?: () => void
  headerStyle?: StyleProp<ViewStyle>
}

const BottomCard = ({
  children,
  title,
  borderedHeader = true,
  onTitlePress,
  style,
  height,
  showClose = false,
  onClose,
  headerStyle,
  swipeable = true,
}: BottomCardProps) => {
  const headerVisible = title || Platform.OS === 'android' || showClose
  const blockStyle = {width: 20}
  return (
    <Panel height={height} style={style}>
      {Platform.OS === 'ios' && swipeable && (
        <IndicatorContainer>
          <Indicator />
        </IndicatorContainer>
      )}
      {headerVisible && (
        <>
          <Header bordered={borderedHeader} style={headerStyle}>
            {(Platform.OS === 'android' || showClose) && (
              <NavigationButton type="close" onPress={onClose} />
            )}
            {title ? (
              <Touchable
                onPress={onTitlePress}
                activeOpacity={onTitlePress ? 0.8 : 1}>
                <Title>{title}</Title>
              </Touchable>
            ) : null}
            {headerVisible && <View style={blockStyle} />}
          </Header>
        </>
      )}
      <Content>{children}</Content>
    </Panel>
  )
}

export const BottomCardContainer = styled.View`
  height: ${({theme}) => theme.screenHeight}px;
  justify-content: flex-end;
  background-color: transparent;
`

const Panel = styled.View<any>`
  background-color: ${({theme}) => theme.background};
  flex-direction: column;
  border-radius: 10px;
  padding-bottom: ${({theme}) => theme.ifIphoneX(90, 90)};
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  padding-top: ${({theme}) => theme.containerPadding}px;
  min-height: ${({theme}) => theme.screenHeight * 0.3};
  ${({height}) =>
    height && typeof height === 'number'
      ? `height: ${height}px`
      : `height: ${height}`}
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
