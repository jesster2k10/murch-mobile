import React, {Children} from 'react'
import {StyleSheet} from 'react-native'
import Modal, {OnSwipeCompleteParams} from 'react-native-modal'
import styled, {css} from 'styled-components/native'
import {metrics} from 'theme'
import {Text} from 'components/typography'
import {NavigationButton} from 'components/buttons'

interface PopoverProps {
  children: React.ReactNode
  closeable?: boolean
  visible: boolean
  onClose: () => void
  title?: string
  borderedHeader?: boolean
}

const Popover = ({
  children,
  closeable = false,
  title,
  visible,
  onClose,
  borderedHeader = false,
}: PopoverProps) => {
  return (
    <Modal
      useNativeDriver
      propagateSwipe
      swipeDirection="down"
      isVisible={visible}
      style={styles.modal}
      deviceHeight={metrics.screenHeight}
      deviceWidth={metrics.screenWidth}
      onBackButtonPress={onClose}
      onSwipeComplete={onClose}>
      <Panel>
        {(title || closeable) && (
          <>
            <IndicatorContainer>
              <Indicator />
            </IndicatorContainer>
            <Header bordered={borderedHeader}>
              {title && <Title>{title}</Title>}
              {closeable && <NavigationButton type="close" />}
            </Header>
          </>
        )}
        <Content>{children}</Content>
      </Panel>
    </Modal>
  )
}

const Panel = styled.View`
  background-color: white;
  flex-direction: column;
  border-radius: 10px;
  padding-bottom: ${({theme}) => theme.ifIphoneX(40, 20)};
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  padding-top: ${({theme}) => theme.containerPadding}px;
  min-height: ${({theme}) => theme.screenHeight * 0.3};
`

const IndicatorContainer = styled.View`
  align-items: center;
`

const Indicator = styled.View`
  width: 50px;
  height: 4px;
  background-color: ${({theme}) => theme.extraLightGray};
  border-radius: 100px;
`

const Header = styled.View<any>`
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 10px;
  ${({bordered, theme}) =>
    bordered &&
    css`
      padding-bottom: 15px;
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
  font-family: ${({theme}) => theme.fonts.medium};
`

const styles = StyleSheet.create({
  modal: {
    margin: 0,
    justifyContent: 'flex-end',
  },
})

export default Popover
