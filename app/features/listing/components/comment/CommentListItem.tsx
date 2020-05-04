import React from 'react'
import {TouchableOpacity} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {Avatar, Small} from 'components'
import {LikeButton} from 'components/buttons/LikeButton'
import styled from 'styled-components/native'
import moment from 'moment'
import {rfs} from 'theme/rfs'
import {UserActions} from 'navigation/actions'
import {LikeCommentMutation} from 'mutations'
import {CommentListItem_comment} from 'generated/CommentListItem_comment.graphql'

interface CommentListItemProps {
  comment: CommentListItem_comment
}

const CommentListItem = ({comment}: CommentListItemProps) => {
  const goToUser = () => UserActions.goToUser(comment.user)
  const likeComment = LikeCommentMutation.useCommit(comment)
  return (
    <Container>
      <TouchableOpacity onPress={goToUser}>
        <AvatarContainer>
          <Avatar size="small" user={comment.user} />
        </AvatarContainer>
      </TouchableOpacity>
      <CaptionContainer>
        <Caption>
          <Username onPress={goToUser}>{comment.user.username}</Username>
          {` ${comment.content}`}
        </Caption>
        <Footer>
          <Date>{moment(comment.createdAt!).fromNow()}</Date>
          {/* //TODO <TouchableOpacity>
            <Reply>Reply</Reply>
          </TouchableOpacity> */}
        </Footer>
      </CaptionContainer>
      <Actions>
        <LikeButton
          size={15}
          liked={comment.liked ?? false}
          onLike={likeComment}
        />
      </Actions>
    </Container>
  )
}

const Container = styled.View`
  flex-direction: row;
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  padding-top: ${({theme}) => theme.containerPadding}px;
  margin-bottom: 5px;
`

const AvatarContainer = styled.View`
  align-items: flex-start;
`

const CaptionContainer = styled.View`
  flex: 1;
  flex-direction: column;
  margin-left: 10px;
`

const Footer = styled.View`
  flex-direction: row;
`

const Actions = styled.View`
  justify-content: center;
  align-items: center;
  padding-right: 5px;
`

const Caption = styled(Small)`
  font-size: ${rfs(11)};
`

const Username = styled(Caption)`
  font-family: ${({theme}) => theme.fonts.medium};
`

const Date = styled(Small)`
  color: ${({theme}) => theme.carbon};
  font-size: ${rfs(10)};
`

const Reply = styled(Small)`
  font-size: ${rfs(10)};
  margin-left: 8px;
`

export default createFragmentContainer(CommentListItem, {
  comment: graphql`
    fragment CommentListItem_comment on Comment {
      id
      content
      createdAt
      liked
      user {
        id
        username
        ...Avatar_user
      }
    }
  `,
})
