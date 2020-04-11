import {routes} from 'navigation/routes'

interface DrawerItem {
  key: string
  title: string
  route: string
  icon?: {icon: string; type?: string}
}

export const drawerItems: DrawerItem[] = [
  {
    key: 'saved',
    title: 'Saved',
    route: routes.main.bookmarks,
    // icon: { icon: 'bookmark', type: 'feather' },
  },
  {
    key: 'orders',
    title: 'Orders',
    route: routes.orders,
    // icon: { icon: 'cash-usd', type: 'md-community' },
  },
  {
    key: 'offers',
    title: 'Offers',
    route: routes.offers,
  },
  {
    key: 'discounts',
    title: 'Discounts',
    route: routes.discounts,
  },
  {
    key: 'preferences',
    title: 'Settings',
    route: routes.main.preferences,
  },
  {
    key: 'reviews',
    title: 'Reviews',
    route: routes.reviews,
  },
]
