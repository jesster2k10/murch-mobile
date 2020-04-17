import React from 'react'
import {View} from 'react-native'
import {TouchableOpacity} from 'react-native-gesture-handler'
import {ProgressiveImage} from 'components/media'
import styled, {css} from 'styled-components/native'
import {Body, Small, Uppercase} from 'components/typography'
import {rfs} from 'utils/rfs'

export interface RowProps {
  image?: React.ReactNode | string
  thumbnail?: string
  extraContent?: React.ReactNode
  title: string | React.ReactNode
  caption?: string | null
  message?: string | React.ReactNode
  titleStyle?: any
  messageStyle?: any
  imageStyle?: any
  containerStyle?: any
  style?: any
  onPress?: () => void
  aside?: React.ReactNode
  renderFooter?: () => React.ReactNode
}

const Row = ({
  image,
  thumbnail,
  extraContent,
  title,
  caption,
  message,
  titleStyle,
  messageStyle,
  style,
  onPress,
  aside,
  renderFooter,
  imageStyle,
  containerStyle,
}: RowProps) => {
  const Root: any = onPress ? TouchableOpacity : View
  const activeOpacity = onPress ? 0.8 : 1
  return (
    <Root
      onPress={onPress}
      activeOpacity={activeOpacity}
      style={containerStyle}>
      <Container style={style}>
        {image && typeof image !== 'string' && React.isValidElement(image) ? (
          <Icon>{image}</Icon>
        ) : (
          typeof image === 'string' && (
            <Image
              style={imageStyle}
              uri={image}
              thumbnailUri={thumbnail || image}
            />
          )
        )}
        <Details>
          <View>
            <Title style={titleStyle}>{title}</Title>
            {caption && <Caption>{caption}</Caption>}
            {React.isValidElement(extraContent) && extraContent}
            {message ? (
              <>
                {React.isValidElement(message) ? (
                  message
                ) : (
                  <Message
                    hasExtraContent={!!extraContent}
                    style={messageStyle}>
                    {message}
                  </Message>
                )}
              </>
            ) : null}
            {renderFooter && <Footer>{renderFooter()}</Footer>}
          </View>
        </Details>
        {React.isValidElement(aside) && aside && <Aside>{aside}</Aside>}
      </Container>
    </Root>
  )
}

const Container = styled.View`
  ${({theme}) => theme.borderBottom}
  flex-direction: row;
  align-items: center;
  padding-bottom: 15px;
  margin-top: 15px;
  background-color: ${({theme}) => theme.background};
`

const Image = styled(ProgressiveImage)`
  width: ${({theme}) => theme.screenWidth * 0.16}px;
  height: ${({theme}) => theme.screenWidth * 0.16}px;
  border-radius: 5px;
`

const Details = styled.View`
  flex: 1;
  flex-direction: column;
  justify-content: space-between;
  margin-right: 10px;
`

const Message = styled<any>(Body)`
  font-size: ${rfs(12)}px;
  ${({hasExtraContent}) =>
    !hasExtraContent &&
    css`
      margin-top: 5px;
    `}
`

const Aside = styled.View``
const Footer = styled.View`
  margin-top: 5px;
`

const Icon = styled.View`
  padding-right: 12px;
`

const Title = styled(Small)``
const Caption = styled(Uppercase)`
  font-size: ${rfs(10)}px;
  margin-top: 2px;
`

export default Row
