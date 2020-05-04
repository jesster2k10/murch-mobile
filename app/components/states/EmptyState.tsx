import React from 'react'
import {
  StyleSheet,
  View,
  ScrollView,
  StyleProp,
  ViewStyle,
  RefreshControl,
} from 'react-native'
import {Title, Body} from 'components/typography'
import {Button, IconButton} from 'components/buttons'
import {rfs} from 'utils/rfs'
import {useTheme} from 'styled-components'
import {fontFamilies} from 'theme/'

export interface EmptyStateProps {
  title?: string
  message?: string
  icon?: string
  iconType?: any
  IconComponent?: React.ComponentClass
  style?: StyleProp<ViewStyle>
  actionTitle?: string
  action?: () => void
  onRefresh?: () => void
  loading?: boolean
  hideIcon?: boolean
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  message = 'Just a simple empty state',
  icon = 'rotate-ccw',
  iconType = 'feather',
  IconComponent,
  action,
  actionTitle,
  style,
  loading = false,
  onRefresh,
  hideIcon,
}: EmptyStateProps) => {
  const {background: backgroundColor, paragraphs} = useTheme()
  const emptyIcon = (IconComponent && <IconComponent />) || (
    <IconButton
      icon={icon}
      style={styles.icon}
      color={paragraphs}
      type={iconType}
    />
  )
  const refreshControl = (
    <RefreshControl refreshing={loading} onRefresh={onRefresh} />
  )
  return (
    <ScrollView
      contentContainerStyle={[styles.container, {backgroundColor}, style]}
      style={[styles.scroll, {backgroundColor}]}
      refreshControl={refreshControl}
      showsVerticalScrollIndicator={false}>
      {!hideIcon && (
        <View style={[styles.iconContainer, {borderColor: paragraphs}]}>
          {emptyIcon}
        </View>
      )}
      <View style={styles.textContainer}>
        {title && <Title style={styles.title}>{title}</Title>}
        <Body style={styles.message}>{message}</Body>
      </View>
      {actionTitle ? (
        <View style={styles.buttonContainer}>
          <Button
            theme="primary"
            size="small"
            onPress={action}
            style={styles.button}>
            {actionTitle}
          </Button>
        </View>
      ) : null}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  icon: {
    fontSize: rfs(26),
    alignSelf: 'center',
  },
  buttonContainer: {
    marginTop: 15,
    width: '60%',
  },
  button: {
    width: '100%',
  },
  title: {
    fontSize: rfs(12),
    fontFamily: fontFamilies.medium,
  },
  textContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    marginTop: 10,
    textAlign: 'center',
    maxWidth: '70%',
    fontSize: rfs(11),
  },
})
