import React from 'react'
import {Text} from 'components/typography'
import {Fade} from 'components/animation'
import styled from 'styled-components/native'
import {Button} from 'components/buttons'

const ListingItemBookmarkMessage = () => {
  return (
    <BookmarkMessageContainer visible={true}>
      <BookmarkMessage>Added item to bookmarks.</BookmarkMessage>
      <Button theme="monochrome" size="small">
        View Bookmarks
      </Button>
    </BookmarkMessageContainer>
  )
}

const BookmarkMessageContainer = styled(Fade)`
  padding: 15px;
  bottom: 55;
  background-color: rgba(0, 0, 0, 0.9);
  right: 0;
  left: 0;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-left: -5px;
`

const BookmarkMessage = styled(Text)`
  color: white;
`

export default ListingItemBookmarkMessage
