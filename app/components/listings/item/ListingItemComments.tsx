import React from 'react'
import {TouchableOpacity} from 'react-native'
import styled from 'styled-components/native'
import {Small} from 'components/typography'
import {ListingItem_listing} from 'generated/ListingItem_listing.graphql'
import {Avatar} from 'components/media'
import {rfs} from 'theme/rfs'
import {colors} from 'theme'
import {ListingActions, UserActions} from 'navigation/actions'

interface ListingItemComments {
  listing: ListingItem_listing
}

const ListingItemComments = ({listing}: ListingItemComments) => {
  // const comment = listing.comments?.nodes && listing.comments.nodes[0]
  const comment: any = null
  if (!comment) return null
  return (
    <Container>
      <TouchableOpacity
        onPress={() => ListingActions.goToListingComments(listing)}>
        <ViewAll>View all comments</ViewAll>
      </TouchableOpacity>
      <Comment>
        <TouchableOpacity onPress={() => UserActions.pushToUser(comment.user)}>
          <Username>{comment.user.username}</Username>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => ListingActions.goToListingComments(listing)}>
          <Content>{comment.content}</Content>
        </TouchableOpacity>
      </Comment>
      <Composer>
        <Avatar size="tiny" user={comment.user} />
        <Input
          placeholder="Add a comment..."
          placeholderTextColor={colors.carbon}
        />
      </Composer>
    </Container>
  )
}

const Container = styled.View`
  padding-right: ${({theme}) => theme.containerPadding}px;
  padding-left: ${({theme}) => theme.containerPadding}px;
  margin-top: -5px;
  margin-bottom: 10px;
`

const Comment = styled.View`
  flex-direction: row;
  margin-bottom: 10px;
`

const Username = styled(Small)`
  margin-right: 5px;
  font-family: ${({theme}) => theme.fonts.medium};
`

const Content = styled(Small)`
  text-align: center;
  align-items: flex-end;
`

const ViewAll = styled(Small)`
  color: gray;
  padding-bottom: 5px;
`

const Composer = styled.View`
  flex: 1;
  flex-direction: row;
  align-items: center;
  margin-top: 5px;
`

const Input = styled.TextInput`
  ${({theme}) => theme.fontStyles.small};
  font-size: ${rfs(11)}px;
  margin-left: 5px;
  color: ${({theme}) => theme.carbon};
`

export default ListingItemComments
