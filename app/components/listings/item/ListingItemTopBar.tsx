import React from 'react'
import {Bold} from 'components/typography'
import {ListingItemTopBar_listing} from 'generated/ListingItemTopBar_listing.graphql'
import {graphql, createFragmentContainer} from 'react-relay'
import styled from 'styled-components/native'
import {fontFamilies} from 'theme'
import {Avatar} from 'components/media'
import {rfs} from 'utils/rfs'
import {BookmarkButton} from 'components/buttons'
import {UserActions} from 'navigation/actions'

interface ListingItemTopBarProps {
  listing: ListingItemTopBar_listing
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
  height: 55px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: ${(props) => props.theme.containerPadding}px 10px;
  ${(props) => props.theme.borderBottom};
`

const TopBarTitle = styled.TouchableOpacity`
  flex: 1;
  margin-left: 10px;
`

const Username = styled(Bold)`
  font-family: ${fontFamilies.medium};
  font-size: ${rfs(12)}px;
  margin-bottom: 5px;
`

export default createFragmentContainer(ListingItemTopBar, {
  listing: graphql`
    fragment ListingItemTopBar_listing on Listing {
      id
      user {
        id
        username
        ...Avatar_user
      }
      bookmarked
    }
  `,
})
