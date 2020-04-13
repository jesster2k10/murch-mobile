import React from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {DashboardNotifications_viewer} from 'generated/DashboardNotifications_viewer.graphql'
import {NotificationListItem, Section, Button} from 'components'
import isEmpty from 'lodash/isEmpty'

interface DashboardNotificationsProps {
  viewer?: DashboardNotifications_viewer
  loading: boolean
}

const DashboardNotifications = ({
  viewer,
  loading,
}: DashboardNotificationsProps) => {
  const notifications = viewer?.notifications?.nodes?.filter(node => !isEmpty(node)) || []
  return (
    <Section title="Notfications" aside={<Button size="small">View All</Button>}>
      {notifications.map(notification => (
        <NotificationListItem notification={notification!} key={notification!.id} />
      ))}
    </Section>
  )
}

export default createFragmentContainer(DashboardNotifications, {
  viewer: graphql`
    fragment DashboardNotifications_viewer on User {
      notifications(first: 5) {
        nodes {
          id
          ...NotificationListItem_notification
        }
      }
    }
  `,
})
