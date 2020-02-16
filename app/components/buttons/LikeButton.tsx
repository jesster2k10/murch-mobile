import React, {memo} from 'react'
import {Bounce} from 'components/animation'
import colors from 'theme/colors'
import Icon from 'react-native-vector-icons/Feather'

interface LikeButtonProps {
  size?: 'small' | 'large' | number
  liked: boolean
  onPress: () => void
}

export const LikeButton: React.FC<LikeButtonProps> = memo(
  ({size = 'large', onPress, liked}: LikeButtonProps) => {
    return (
      <Bounce onPress={onPress}>
        {liked ? (
          <Icon
            name="heart"
            color={colors.danger}
            size={typeof size === 'number' ? size : 30}
          />
        ) : (
          <Icon
            name="heart"
            color={colors.headings}
            size={typeof size === 'number' ? size : 30}
          />
        )}
      </Bounce>
    )
  },
)
