import React from 'react'
import {Bold} from 'components/typography'
import {ListingItem_listing} from 'generated/ListingItem_listing.graphql'
import styled from 'styled-components/native'
import {fontFamilies} from 'theme'
import {Avatar} from 'components/media'
import {rfs} from 'utils/rfs'
import {BookmarkButton} from 'components/buttons'
import {UserActions} from 'navigation/actions'

interface ListingItemTopBarProps {
  listing: ListingItem_listing
  onBookmark: (bookmarked: boolean) => void
}

const ListingItemTopBar = ({listing, onBookmark}: ListingItemTopBarProps) => {
  const bookmarkStyle = {
    paddingLeft: 8,
    alignItems: 'flex-end',
  }
  return (
    <TopBar>
      <Avatar user={listing.user} size="small" />
      <TopBarTitle onPress={() => UserActions.goToUser(listing.user)}>
        <Username>{listing.user.username}</Username>
      </TopBarTitle>
      <BookmarkButton
        bookmarked={listing.bookmarked}
        onBookmark={onBookmark}
        style={bookmarkStyle}
      />
    </TopBar>
  )
}

const TopBar = styled.View`
  height: 55;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: ${props => props.theme.containerPadding}px 10px;
  ${props => props.theme.borderBottom};
`

const TopBarTitle = styled.TouchableOpacity`
  flex: 1;
  margin-left: 10;
`

const Username = styled(Bold)`
  font-family: ${fontFamilies.medium};
  font-size: ${rfs(12)}px;
  margin-bottom: 5;
`

export default ListingItemTopBar
