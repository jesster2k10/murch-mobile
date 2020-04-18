import React, {useCallback, useState, useEffect} from 'react'
import {VStack, Avatar, Bold, Small, Button, Icon} from 'components'
import styled from 'styled-components/native'
import {useNavigation} from '@react-navigation/native'
import {rfs} from 'utils/rfs'
import moment from 'moment'
import {FollowUserMutation} from 'mutations'
import {UserActions} from 'navigation/actions'
import {graphql, createFragmentContainer} from 'react-relay'
import {UserHeader_user} from 'generated/UserHeader_user.graphql'
import {isEmpty} from 'lodash'
import UserStat from './UserStat'
// import SuggestedUsers from './SuggestedUsers'

interface UserHeaderProps {
  user: UserHeader_user
  viewer: any
}

const UserHeader = ({user, viewer}: UserHeaderProps) => {
  const {navigate, setOptions} = useNavigation()
  const [suggestedUsersVisible, setSuggestedUsersVisible] = useState(true)
  const isCurrentUser = viewer?.id === user?.id
  const followUser = useCallback(() => {
    FollowUserMutation.commit({userId: user.id, followed: !user.follows})
  }, [user])
  const vacationUntil = user.shop?.vacationUntil as string
  const toggleSuggestedUsers = () => {
    setSuggestedUsersVisible((visible) => !visible)
  }
  const mututalFollowers = user?.mutualFollowers?.nodes || []
  const maxMutualIdx = mututalFollowers.length - 1

  useEffect(() => {
    setOptions({
      title: user.username,
    })
  }, [user])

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
              <VacationMessage>
                &quot;{user.shop.vacationMessage}&quot;
              </VacationMessage>
            )}
            <VacationAction size="small" buttonTheme="error">
              {isCurrentUser ? 'Edit Profile' : 'Learn more'}
            </VacationAction>
          </VacationNotice>
        )}
        <AvatarContainer>
          <Avatar user={user} size="medium" />
          <Stats>
            {user.shop ? (
              <UserStat label="Listings" stat={user.counter?.listings} />
            ) : null}
            <UserStat
              label="Followers"
              stat={user.counter?.followers}
              onPress={() => UserActions.goToFollowers(user)}
            />
            <UserStat
              label="Following"
              stat={user.counter?.following}
              onPress={() => UserActions.goToFollowing(user)}
            />
          </Stats>
        </AvatarContainer>
      </VStack>
      <Title>
        <Username>{user.name || user.username}</Username>
        {user.bio ? <Bio>{user.bio}</Bio> : null}
      </Title>
      {!isEmpty(mututalFollowers) && (
        <MutualFollowers>
          Followed by{' '}
          {mututalFollowers.map((node, index) => (
            <MutualFollower
              key={node?.id}
              onTouchStart={() => UserActions.pushToUser(node)}>
              {node?.username}
              {(index > 0 || index < maxMutualIdx) && ','}
            </MutualFollower>
          ))}
        </MutualFollowers>
      )}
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
              <Icon
                type="antd"
                icon={suggestedUsersVisible ? 'caretup' : 'caretdown'}
                size={10}
              />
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

const AvatarContainer = styled.View`
  justify-content: center;
  flex-direction: row;
`

const Username = styled(Bold)`
  font-family: ${({theme}) => theme.fonts.medium};
`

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

const MutualFollowers = styled(Small)`
  margin-top: 5px;
`

const MutualFollower = styled(MutualFollowers)`
  font-family: ${({theme}) => theme.fonts.medium};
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
          username
        }

        totalCount
      }
      shop {
        id
        vacationUntil: vacationUntill
        vacationEnabled
        vacationMessage
      }
      counter {
        followers
        following
        listings
      }
      ...Avatar_user
    }
  `,
})
