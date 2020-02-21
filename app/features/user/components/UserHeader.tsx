/* eslint-disable react/jsx-one-expression-per-line */
import React from 'react'
import {User_user} from 'generated/User_user.graphql'
import {VStack, HStack, Avatar, Bold, Small, Button} from 'components'
import styled from 'styled-components/native'
import {routes} from 'navigation/routes'
import {useNavigation} from '@react-navigation/native'
import {rfs} from 'utils/rfs'
import {fonts} from 'theme'
import moment from 'moment'
import UserStat from './UserStat'

interface UserHeaderProps {
  user: User_user
}

const UserHeader = ({user}: UserHeaderProps) => {
  const {navigate} = useNavigation()
  return (
    <Container>
      <VStack>
        {user.shop && user.shop.vacationEnabled && (
          <VacationNotice>
            <VacationMessage>
              This store is on vacation mode, you will not be able to purchase
              items from them until{' '}
              <Small style={fonts.boldSmall}>
                {moment(user.shop.vacationUntill).format('MMM Do YYYY')}
              </Small>
            </VacationMessage>
            {user.shop.vacationMessage && (
              <VacationMessage>"{user.shop.vacationMessage}"</VacationMessage>
            )}
            <VacationAction size="small" theme="danger">
              Learn more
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
        <FollowButton size="small">
          {user.isFollowing ? 'Unfollow' : 'Follow'}
        </FollowButton>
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
`

const FollowButton = styled(Button)`
  height: 32px;
  padding: 0;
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

const VacationAction = styled(Button)`
  margin-bottom: 2px;
`

export default UserHeader
