import {useColorScheme} from 'react-native-appearance'

function useContentLoaderColors() {
  const scheme = useColorScheme()
  const backgroundColor = scheme === 'dark' ? 'rgb(28, 28, 28)' : undefined
  const foregroundColor = scheme === 'dark' ? 'rgb(34, 34, 34)' : undefined

  return {
    backgroundColor,
    foregroundColor,
  }
}

export default useContentLoaderColors
