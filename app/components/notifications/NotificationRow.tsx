import React from 'react'
import moment from 'moment'
import {StyleSheet} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {metrics, fonts} from 'theme'
import {rfs} from 'theme/rfs'
import {NotificationRow_notification} from 'generated/NotificationRow_notification.graphql'
import {Avatar} from 'components/media'
import Row, {RowProps} from 'components/layout/Row'

type NotificationRowProps = RowProps & {
  notification: NotificationRow_notification
}

const NotificationRow: React.FC<NotificationRowProps> = ({
  notification,
  message,
  messageStyle,
  containerStyle,
  ...props
}) => (
  <Row
    {...props}
    image={<Avatar user={notification.actor} size="tiny" />}
    message={message || moment(notification.createdAt as any).fromNow()}
    messageStyle={[styles.message, messageStyle]}
    containerStyle={[styles.container, containerStyle]}
  />
)

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: metrics.containerPadding,
  },
  message: {
    ...fonts.caption,
    fontSize: rfs(10.5),
    marginTop: -1.5,
  },
})

export default createFragmentContainer(NotificationRow, {
  notification: graphql`
    fragment NotificationRow_notification on Notification {
      id
      actor {
        ...Avatar_user
      }
      createdAt
    }
  `,
})
