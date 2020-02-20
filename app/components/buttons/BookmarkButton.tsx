import React from 'react'
import {Bounce} from 'components/animation'
import {IconButton} from './IconButton'

interface BookmarkButtonProps {
  bookmarked?: boolean
  onBookmark?: (bookmarked: boolean) => void
  style?: object
  size?: number
}

export const BookmarkButton: React.FC<BookmarkButtonProps> = ({
  bookmarked = false,
  onBookmark,
  style,
  size = 24,
}: BookmarkButtonProps) => (
  <Bounce onPress={onBookmark ? () => onBookmark(!bookmarked) : () => {}}>
    <IconButton
      icon={bookmarked ? 'bookmark' : 'bookmark-o'}
      type="fa"
      size={size}
      style={style}
    />
  </Bounce>
)
