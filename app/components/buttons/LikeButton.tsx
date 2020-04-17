import React, {memo} from 'react'
import {Bounce} from 'components/animation'
import Icon from 'react-native-vector-icons/AntDesign'
import {useTheme} from 'styled-components'

interface LikeButtonProps {
  size?: 'small' | 'large' | number
  liked: boolean
  onLike: (liked: boolean) => void
}

export const LikeButton: React.FC<LikeButtonProps> = memo(
  ({size = 'large', onLike, liked}: LikeButtonProps) => {
    const {headings} = useTheme()
    const onPress = () => onLike(!liked)
    return (
      <Bounce onPress={onPress} expandScale={1.2}>
        {liked ? (
          <Icon
            name="heart"
            color="#F56040"
            size={typeof size === 'number' ? size : 30}
          />
        ) : (
          <Icon
            name="hearto"
            color={headings}
            size={typeof size === 'number' ? size : 30}
          />
        )}
      </Bounce>
    )
  },
)
