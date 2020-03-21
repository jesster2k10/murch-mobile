import React from 'react'
import {View, Text, TouchableOpacity} from 'react-native'
import {ListingItem_listing} from 'generated/ListingItem_listing.graphql'
import isEmpty from 'lodash/isEmpty'
import styled, {css} from 'styled-components/native'
import {Avatar} from 'components/media'
import {Body} from 'components/typography'
import {rfs} from 'utils/rfs'
import {ListingActions} from 'navigation/actions'

interface ListingItemLikesProps {
  listing: ListingItem_listing
}

const ListingItemLikes = ({listing}: ListingItemLikesProps) => {
  const {likes, likesCount} = listing
  if (!likes || !likes.nodes || isEmpty(likes.nodes)) {
    return null
  }
  const hasOtherLikes = likesCount && likesCount > likes.nodes?.length

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => ListingActions.goToListingLikes(listing)}>
      <Likes>
        <Avatars>
          {likes.nodes.map((like, index) => (
            <LikeAvatar
              key={like?.id}
              size="tiny"
              user={like}
              secondary={index > 0}
            />
          ))}
        </Avatars>
        <LikedBy numberOfLines={999}>
          Liked By{' '}
          <LikedByUsernames>
            {likes.nodes.map(like => like?.username).join(', ')}
          </LikedByUsernames>{' '}
          {hasOtherLikes && (
            <>
              and <LikedByUsernames>{likesCount} others</LikedByUsernames>
            </>
          )}
        </LikedBy>
      </Likes>
    </TouchableOpacity>
  )
}

const Likes = styled.View`
  flex-direction: row;
  padding-top: 15px;
  align-items: center;
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
`

const Avatars = styled.View`
  flex-direction: row;
`

const LikeAvatar = styled<any>(Avatar)`
  ${({secondary, theme}) =>
    secondary &&
    css`
      margin-left: -10px;
      border-width: 1.5px;
      border-color: ${theme.background};
      width: 22.5;
      height: 22.5;
      margin-top: -1.5;
    `}
`

const LikedBy = styled(Body)`
  margin-left: 10px;
  justify-content: center;
  align-items: center;
  font-size: ${rfs(12)}px;
  width: 95%;
`

const LikedByUsernames = styled(Body)`
  font-family: ${({theme}) => theme.fonts.medium};
`

export default ListingItemLikes
