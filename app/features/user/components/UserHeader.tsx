/* eslint-disable react/jsx-one-expression-per-line */
import React, {useCallback, useState} from 'react'
import {UserHeader_user} from 'generated/UserHeader_user.graphql'
import {VStack, HStack, Avatar, Bold, Small, Button, Icon, Query} from 'components'
import styled from 'styled-components/native'
import {routes} from 'navigation/routes'
import {useNavigation} from '@react-navigation/native'
import {rfs} from 'utils/rfs'
import moment from 'moment'
import {FollowUserMutation} from 'mutations'
import UserStat from './UserStat'
import {UserActions} from 'navigation/actions'
import {graphql, createFragmentContainer} from 'react-relay'
import SuggestedUsers from './SuggestedUsers'

interface UserHeaderProps {
  user: UserHeader_user
  viewer: any
}

const UserHeader = ({user, viewer}: UserHeaderProps) => {
  const {navigate} = useNavigation()
  const [suggestedUsersVisible, setSuggestedUsersVisible] = useState(true)
  const isCurrentUser = viewer?.id === user?.id
  const followUser = useCallback(() => {
    FollowUserMutation.commit({userId: user.id, followed: !user.follows})
  }, [user])
  const vacationUntil = user.shop?.vacationUntil as string
  const toggleSuggestedUsers = () => {
    setSuggestedUsersVisible(visible => !visible)
  }

  return (
    <Container>
      <VStack>
        {user.shop && user.shop.vacationEnabled && (
          <VacationNotice>
            <VacationMessage>
              {isCurrentUser ? 'You are on' : 'This store is on'} vacation mode,
              {isCurrentUser ? ' customers' : ' you'} will not be able to
              purchase items from {isCurrentUser ? 'you' : 'them'} until{' '}
              <Small>{moment(vacationUntil).format('MMM Do YYYY')}</Small>
            </VacationMessage>
            {user.shop.vacationMessage && (
              <VacationMessage>"{user.shop.vacationMessage}"</VacationMessage>
            )}
            <VacationAction size="small" buttonTheme="error">
              {isCurrentUser ? 'Edit Profile' : 'Learn more'}
            </VacationAction>
          </VacationNotice>
        )}
        <HStack>
          <Avatar user={user} size="medium" />
          <Stats>
            {user.shop ? (
              <UserStat label="Listings" stat={user.listingsCount} />
            ) : null}
            <UserStat label="Followers" stat={user.followersCount} />
            <UserStat
              label="Following"
              stat={user.followingCount}
              onPress={() => navigate(routes.user.following)}
            />
          </Stats>
        </HStack>
      </VStack>
      <Title>
        <Username>{user.name || user.username}</Username>
        {user.bio ? <Bio>{user.bio}</Bio> : null}
      </Title>
      <Actions>
        {isCurrentUser ? (
          <FollowButton
          block
            size="small"
            theme="monochrome-bordered"
            onPress={UserActions.goToEditProfile}>
            Edit Profile
          </FollowButton>
        ) : (
          <>
            <FollowButton
              block
              size="small"
              theme={!user.follows ? 'dark' : 'monochrome-bordered'}
              onPress={followUser}>
              {user.follows ? 'Unfollow' : 'Follow'}
            </FollowButton>
            <CaretButton onPress={toggleSuggestedUsers}>
              <Icon type="antd" icon={suggestedUsersVisible ? 'caretup' : 'caretdown'}  size={10} />
            </CaretButton>
          </>
        )}
      </Actions>
    </Container>
  )
}

const Container = styled.View`
  padding: ${({theme}) => theme.containerPadding}px;
  flex-direction: column;
`

const Stats = styled.View`
  flex: 1;
  justify-content: space-evenly;
  align-items: center;
  flex-direction: row;
`

const Title = styled.View`
  margin-top: 10px;
`

const Username = styled(Bold)``

const Bio = styled(Small)`
  margin-top: 5;
  line-height: ${rfs(11) * 1.35};
  font-size: ${rfs(11)};
`

const Actions = styled.View`
  margin-top: 10px;
  flex-direction: row;
  width: 100%;
`

const FollowButton = styled(Button)`
  height: 32px;
  padding: 0;
` as any

const CaretButton = styled(Button)`
  height: 32px;
  width: 32px;
  margin-left: 5px;
`

const VacationNotice = styled.View`
  padding: ${({theme}) => theme.containerPadding}px;
  background-color: ${({theme}) => theme.dangerBackground};
  margin-top: -${({theme}) => theme.containerPadding}px;
  margin-bottom: ${({theme}) => theme.containerPadding}px;
  margin-left: -${({theme}) => theme.containerPadding}px;
  margin-right: -${({theme}) => theme.containerPadding}px;
  align-items: center;
  padding-bottom: 5px;
  width: ${({theme}) => theme.screenWidth}px;
`

const VacationMessage = styled(Small)`
  text-align: center;
`

const VacationAction = styled(Button)<any>`
  margin-bottom: 2px;
`

export default createFragmentContainer(UserHeader, {
  user: graphql`
    fragment UserHeader_user on User {
      id
      bio
      name
      username
      follows
      follower
      mutualFollowers {
        nodes {
          id
          name
        }
      }
      shop {
        id
        vacationUntil: vacationUntill
        vacationEnabled
        vacationMessage
      }
      followingCount
      followersCount
      listingsCount
      ...Avatar_user
    }
  `,
})
