import {NotificationListItem_notification} from 'generated/NotificationListItem_notification.graphql'

type Notification = NotificationListItem_notification

export function isFollowNotification(notification: Notification) {
  return (
    notification.notificationType === 'FOLLOW' ||
    (notification.targetType === 'FOLLOW' &&
      notification.secondaryTargetType === 'USER')
  )
}

export function isLikeNotification(notification: Notification) {
  return (
    notification.notificationType === 'LIKE' ||
    (notification.targetType === 'LIKE' &&
      notification.secondaryTargetType === 'LISTING')
  )
}

export function isChatMessageNotification(notification: Notification) {
  return (
    notification.notificationType === 'CHAT_MESSAGE' ||
    (notification.targetType === 'CHAT_MESSAGE' &&
      notification.secondaryTargetType === 'CHAT')
  )
}
