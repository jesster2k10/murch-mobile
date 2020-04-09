import React from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {UserCard_user} from 'generated/UserCard_user.graphql'
import styled from 'styled-components/native'
import {Small} from 'components/typography'
import {Avatar} from 'components/media'
import {ListingGridItem} from 'components/listings'
import {ListingActions} from 'navigation/actions'

interface UserCardProps {
  user?: UserCard_user | null
}

const UserCard = ({user}: UserCardProps) => {
  if (!user || !user.listings) return null

  return (
    <Container>
      <Header>
        <Avatar user={user} size="small" />
        <Details>
          {user.name ? (
            <>
              <Name>{user.name}</Name>
              <Username>{user.username}</Username>
            </>
          ) : (
            <Name>{user.name}</Name>
          )}
        </Details>
      </Header>
      <Grid>
        {user.listings.nodes?.map((node) =>
          node ? (
            <ListingGridItem
              key={node.id}
              listing={node}
              onPress={ListingActions.goToListing}
            />
          ) : null,
        )}
      </Grid>
    </Container>
  )
}

const Container = styled.View`
  flex-direction: column;
  margin-bottom: 15px;
  max-width: ${({theme}) => theme.screenWidth}px;
`

const Header = styled.View`
  flex-direction: row;
  height: 40px;
  flex-direction: row;
  align-items: center;
  margin-bottom: 10px;
  margin-left: ${({theme}) => theme.containerPadding}px;
  margin-right: ${({theme}) => theme.containerPadding}px;
`

const Details = styled.View`
  margin-left: 10px;
`

const Username = styled(Small)`
  text-align: left;
  color: grey;
  margin-top: -3px;
`

const Name = styled(Small)`
  font-family: ${({theme}) => theme.fonts.medium};
`

const Grid = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  width: 100%;
`

export default createFragmentContainer(UserCard, {
  user: graphql`
    fragment UserCard_user on User {
      id
      name
      username
      listings(first: 6) {
        nodes {
          id
          ...ListingGridItem_listing
        }
      }
      ...Avatar_user
    }
  `,
})
