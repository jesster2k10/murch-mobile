import React, {useEffect} from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {User_user} from 'generated/User_user.graphql'
import {Container} from 'components'
import {useNavigation} from '@react-navigation/native'
import {ListingGrid} from 'components/listings'
import UserHeader from './UserHeader'

interface UserProps {
  user: User_user
}

const User = ({user}: UserProps) => {
  const {setOptions} = useNavigation()
  useEffect(() => {
    setOptions({
      title: user.username,
    })
  }, [user, setOptions])

  return (
    <Container>
      <UserHeader user={user} />
      {user.shop && user.shop.listings && (
        <ListingGrid listings={user.shop.listings?.nodes} />
      )}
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
