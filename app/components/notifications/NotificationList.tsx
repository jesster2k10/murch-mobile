import React from 'react'
import {ListRenderItemInfo} from 'react-native'
import {ListProps, List} from 'components/lists'
import {NotificationListItem_notification} from 'generated/NotificationListItem_notification.graphql'
import NotificationListItem from './NotificationListItem'

type Notification = NotificationListItem_notification
type NotificationListProps = {
  notifications?: (Notification | null)[] | null
} & Omit<ListProps<Notification>, 'data' | 'connection'>

const NotificationList = ({notifications, ...props}: NotificationListProps) => {
  const renderItem = ({item}: ListRenderItemInfo<any>) => {
    return <NotificationListItem notification={item} />
  }
  const data = (notifications?.filter(
    (item) => item !== null && item !== undefined,
  ) || []) as Notification[]
  return <List data={data} renderItem={renderItem} {...props} />
}

export default NotificationList
