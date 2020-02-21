import React, {useEffect} from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {User_user} from 'generated/User_user.graphql'
import {Container} from 'components'
import {useNavigation} from '@react-navigation/native'
import {ListingGrid} from 'components/listings'
import {ListingActions} from 'navigation/actions'
import isEmpty from 'lodash/isEmpty'
import UserHeader from './UserHeader'

interface UserProps {
  user: User_user
  retry?: any
}

const User = ({user, retry}: UserProps) => {
  const {setOptions} = useNavigation()
  useEffect(() => {
    setOptions({
      title: user.username,
    })
  }, [user, setOptions])
  const isShop = Boolean(user.shop)
  const listings =
    (user.shop && user.shop.listings && user.shop.listings.nodes) || []
  const emptyStateMessage = isShop
    ? `@${user.username} has not published any listings yet.`
    : ''

  return (
    <Container>
      {isEmpty(listings) && <UserHeader user={user} />}
      <ListingGrid
        ListHeaderComponent={<UserHeader user={user} />}
        listings={listings}
        onPress={ListingActions.pushToListing}
        emptyStateMessage={emptyStateMessage}
        emptyStateTitle="Nothing for sale"
        retry={retry}
      />
    </Container>
  )
}

export default createFragmentContainer(User, {
  user: graphql`
    fragment User_user on User {
      id
      username
      name
      followingCount
      followersCount
      listingsCount
      isFollowing
      isFollower
      bio
      thumbAvatar: avatar(variant: thumb)
      avatar(variant: medium)
      shop {
        id
        vacationUntill
        vacationEnabled
        vacationMessage
        announcement
        policyRefunds
        policyWelcome
        policyRefunds
        policyShipping
        policyAdditional
        listings(first: 10) {
          nodes {
            ...ListingGridItem_listing
          }
        }
      }
    }
  `,
})
