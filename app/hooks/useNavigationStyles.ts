import {useColorScheme} from 'react-native-appearance'
import navigationStyles from 'theme/navigation'

function useNavigationStyles() {
  let scheme = useColorScheme() || 'light'
  if (scheme === 'no-preference') scheme = 'light'
  return navigationStyles[scheme]
}

export default useNavigationStyles
