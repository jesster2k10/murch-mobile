import React from 'react'
import {Bold} from 'components/typography'
import {ListingItem_listing} from 'generated/ListingItem_listing.graphql'
import styled from 'styled-components/native'
import {fontFamilies} from 'theme'
import {Avatar} from 'components/media'
import {rfs} from 'utils/rfs'
import {BookmarkButton} from 'components/buttons'
import {routes} from 'navigation/routes'
import {useNavigation} from '@react-navigation/native'

interface ListingItemTopBarProps {
  listing: ListingItem_listing
}

const ListingItemTopBar = ({listing}: ListingItemTopBarProps) => {
  const bookmarkStyle = {
    paddingLeft: 8,
    alignItems: 'flex-end',
  }
  const {navigate} = useNavigation()
  return (
    <TopBar>
      <Avatar user={listing.user} size="small" />
      <TopBarTitle
        onPress={() => navigate(routes.user, {userId: listing.user.id})}>
        <Username>{listing.user.username}</Username>
      </TopBarTitle>
      <BookmarkButton style={bookmarkStyle} />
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
  font-size: ${rfs(12)};
  margin-bottom: 5;
`

export default ListingItemTopBar
