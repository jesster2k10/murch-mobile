import {ColorSchemeName} from 'react-native-appearance'
import HomeIcon from 'navigation/components/icons/Home'
import ProfileIcon from 'navigation/components/icons/Profile'
import SearchIcon from 'navigation/components/icons/Search'
import InboxIcon from 'navigation/components/icons/Inbox'
import SellIcon from 'navigation/components/icons/Sell'
import {fontFamilies} from 'theme'
import routes from 'navigation/routes'

const backgrounds = {
  light: {
    activeColor: 'rgba(207,235,239,1)',
    inactiveColor: 'rgba(207,235,239,0)',
  },
  dark: {
    activeColor: 'rgb(16, 16, 16)',
    inactiveColor: 'rgba(207,235,239,0)',
  },
}

const labelStyles = {
  light: {
    color: '#1194AA',
    fontFamily: fontFamilies.regular,
  },
  dark: {
    color: 'white',
    fontFamily: fontFamilies.regular,
  },
}

const iconStyles = {
  light: {
    activeColor: 'rgba(17,148,170,1)',
    inactiveColor: 'rgba(0,0,0,1)',
  },
  dark: {
    activeColor: 'rgba(255,255,255,1)',
    inactiveColor: 'rgba(255,255,255,0.2)',
  },
}

const generateTabs = (scheme: ColorSchemeName) => {
  const colorScheme = scheme === 'no-preference' ? 'light' : scheme
  const background = backgrounds[colorScheme]
  const labelStyle = labelStyles[colorScheme]
  const iconStyle = iconStyles[colorScheme]

  return {
    [routes.tabs.home]: {
      icon: {
        component: HomeIcon,
        ...iconStyle,
      },
      labelStyle,
      background,
    },
    [routes.tabs.explore]: {
      icon: {
        component: SearchIcon,
        ...iconStyle,
      },
      labelStyle,
      background,
    },
    [routes.tabs.sell]: {
      icon: {
        component: SellIcon,
        ...iconStyle,
      },
      labelStyle,
      background,
    },
    [routes.tabs.inbox]: {
      icon: {
        component: InboxIcon,
        ...iconStyle,
      },
      labelStyle,
      background,
    },
    [routes.tabs.me]: {
      icon: {
        component: ProfileIcon,
        ...iconStyle,
      },
      labelStyle,
      background,
    },
  }
}

export {generateTabs}
