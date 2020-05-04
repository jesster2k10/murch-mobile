import React from 'react'
import {
  StyleSheet,
  View,
  StyleProp,
  ViewStyle,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
} from 'react-native'
import {Small} from 'components/typography'
import {rfs} from 'theme/rfs'
import {Icon, IconProps} from 'components/layout/Icon'
import isEmpty from 'lodash/isEmpty'
import {useTheme} from 'styled-components'

export interface ErrorStateProps {
  message?: string
  retry?: any
  icon?: string
  iconType?: IconProps['type']
  Illustration?: React.ComponentType
  loading?: boolean
  style?: StyleProp<ViewStyle>
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message = 'Network Error',
  icon: iconName,
  iconType: type = 'feather',
  style,
  retry,
  loading,
}: ErrorStateProps) => {
  const {background, paragraphs} = useTheme()
  const refreshControl = (
    <RefreshControl refreshing={loading || false} onRefresh={retry} />
  )
  const icon = iconName || 'ios-refresh'
  const iconType = isEmpty(iconName) ? 'ion-icons' : type
  return (
    <ScrollView
      style={[styles.container, style, {backgroundColor: background}]}
      contentContainerStyle={styles.content}
      refreshControl={refreshControl}>
      <TouchableOpacity onPress={retry} style={styles.content}>
        <View style={styles.iconContainer}>
          <Icon
            icon={icon}
            style={styles.icon}
            color={paragraphs}
            type={iconType}
          />
        </View>
        {React.isValidElement(message) ||
          (typeof message === 'string' && (
            <Small style={styles.message}>{message}</Small>
          ))}
      </TouchableOpacity>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  iconContainer: {},
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
  },
  message: {
    marginTop: 10,
    textAlign: 'center',
    maxWidth: '70%',
    fontSize: rfs(11),
  },
  buttonContainer: {
    marginTop: 15,
    width: '60%',
  },
  button: {
    width: '100%',
  },
  illustration: {
    marginBottom: 25,
  },
  icon: {
    fontSize: 48,
    marginBottom: 10,
  },
})
