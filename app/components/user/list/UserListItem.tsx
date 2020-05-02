import React from 'react'
import {StyleSheet} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {UserListItem_user} from 'generated/UserListItem_user.graphql'
import Row from 'components/layout/Row'
import {Avatar} from 'components/media'
import {metrics} from 'theme'
import {Button} from 'components/buttons'
import {UserActions} from 'navigation/actions'
import {useTheme} from 'styled-components'

interface UserListItem {
  user: UserListItem_user
  action?: 'follow' | 'block'
  viewer?: {id: string}
}

const UserListItem = ({user, action = 'follow', viewer}: UserListItem) => {
  const {fontStyles: fonts} = useTheme()
  const width = metrics.screenWidth * 0.2
  const aside = (() => {
    switch (action) {
      case 'follow':
        return (
          <Button
            size="small"
            theme={user.follows ? 'monochrome-bordered' : 'dark'}
            style={{width}}>
            {viewer?.id === user.id
              ? 'Edit Profile'
              : user.follows
              ? 'Unfollow'
              : 'Follow'}
          </Button>
        )
      case 'block':
        return (
          <Button size="small" theme="monochrome-bordered">
            Block
          </Button>
        )
      default:
        return null
    }
  })()
  return (
    <Row
      image={<Avatar user={user} size="small" />}
      title={user.username}
      message={user.name}
      titleStyle={fonts.medium}
      style={styles.container}
      messageStyle={styles.message}
      aside={aside}
      onPress={() => UserActions.pushToUser(user)}
    />
  )
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 0,
    marginBottom: 0,
    paddingBottom: 5,
    paddingHorizontal: 15,
  },
  message: {
    marginTop: 2,
    color: 'gray',
  },
})

export default createFragmentContainer(UserListItem, {
  user: graphql`
    fragment UserListItem_user on User {
      id
      username
      name
      follows
      ...Avatar_user
    }
  `,
})
