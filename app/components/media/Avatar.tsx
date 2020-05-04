import React from 'react'
import {
  StyleProp,
  ImageStyle,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  ImageProps,
  ImageBackgroundProps,
  View,
} from 'react-native'
import isEmpty from 'lodash/isEmpty'
import Animated from 'react-native-reanimated'
import {Bold} from 'components/typography'
import {rfs} from 'theme/rfs'
import get from 'lodash/get'
import FastImage from 'react-native-fast-image'
import styled from 'styled-components/native'
import {createFragmentContainer, graphql} from 'react-relay'

type AvatarSize = 'tiny' | 'small' | 'default' | 'medium' | 'large' | number

interface Props {
  size?: AvatarSize
  style?: StyleProp<ImageStyle>
  onPress?: () => void
  background?: Boolean
  user?: any
  children?: React.ReactNode
}

type AvatarProps = Props & Partial<ImageProps> & Partial<ImageBackgroundProps>

const avatarWidthHeight = (size: AvatarSize) => {
  if (typeof size === 'number') return size

  switch (size) {
    case 'tiny':
      return 20
    case 'small':
      return 30
    case 'large':
      return 100
    case 'medium':
      return 70
    default:
      return 50
  }
}

const Avatar: React.FunctionComponent<AvatarProps> = ({
  size: _size = 'default',
  style: _style,
  onPress,
  background = false,
  user = null,
  children,
  ...props
}: AvatarProps): JSX.Element => {
  const Touchable: any = onPress ? TouchableOpacity : View
  const size = avatarWidthHeight(_size)
  const imageSource = get(user, 'avatar.url')
  const style = {
    width: size,
    height: size,
    borderRadius: size / 2,
    ...StyleSheet.flatten(_style),
  }
  const name = user?.name || user?.username || ''
  const initials = name
    .split(' ')
    .map((n: string[]) => n[0])
    .join('')
    .toUpperCase()
    .substr(0, 2)
  const ImageComponent = background
    ? Animated.createAnimatedComponent(ImageBackground)
    : Animated.createAnimatedComponent(FastImage)

  return (
    <Touchable onPress={onPress}>
      {!isEmpty(imageSource) ? (
        <ImageComponent
          {...props}
          style={style}
          imageStyle={style as any}
          source={{
            uri: imageSource,
          }}
        />
      ) : (
        <BlankAvatar style={style}>
          {children || <BlankTitle size={size}>{initials}</BlankTitle>}
        </BlankAvatar>
      )}
    </Touchable>
  )
}

const BlankAvatar = styled.View`
  background-color: ${(props) => props.theme.dirtysnow};
  justify-content: center;
  align-items: center;
`

const BlankTitle = styled<any>(Bold)`
  font-size: ${(props) => (props.size === 'tiny' ? rfs(8) : rfs(11))}px;
`

export default createFragmentContainer(Avatar, {
  user: graphql`
    fragment Avatar_user on User {
      avatar {
        url
        dominantColor
      }
    }
  `,
})
