import React, {useEffect, useState} from 'react'
import {
  SectionList,
  SectionListProps,
  RefreshControl,
  Animated,
  View,
  ActivityIndicator,
  StyleSheet,
  StyleProp,
  TextStyle,
  ViewStyle,
} from 'react-native'
import isEmpty from 'lodash/isEmpty'
import {Small} from 'components/typography'
import {parseError} from 'utils/errors'
import {EmptyState} from '../states/EmptyState'
import {ErrorState} from '../states/ErrorState'

export interface Section<T> {
  key: string
  title?: string
  data: T[]
}

interface Props<T> {
  emptyStateTitle?: string
  emptyStateMessage?: string
  emptyStateActionTitle?: string
  emptyStateIcon?: string
  emptyStateAction?: () => void
  loading?: boolean
  loadingText?: string
  loadIfNotEmpty?: boolean
  loadingTextStyle?: StyleProp<TextStyle>
  loadingContainerStyle?: StyleProp<ViewStyle>
  loadingStyle?: StyleProp<ViewStyle>
  error?: Error | Error[] | string | string[]
  retry?: () => void
  sections?: Section<T>[]
  spinnerOnLoad?: boolean
}

type ListProps<T> = Props<T> & Omit<Partial<SectionListProps<T>>, 'sections'>

export function SectionedList<T>({
  emptyStateTitle,
  emptyStateMessage,
  emptyStateActionTitle,
  emptyStateAction,
  emptyStateIcon,
  loading = false,
  loadingText,
  loadingTextStyle,
  loadingContainerStyle,
  loadingStyle,
  error,
  retry,
  sections,
  spinnerOnLoad = false,
  loadIfNotEmpty = false,
  ...props
}: ListProps<T>) {
  const [refreshing, setRefreshing] = useState(false)
  const ListComponent = Animated.createAnimatedComponent(SectionList)
  const data = sections

  const hasData = data
    ? !isEmpty(data.map((item) => item.data))
    : !isEmpty(data)

  useEffect(() => {
    if (spinnerOnLoad) {
      setRefreshing(loading)
    }
  }, [loading, spinnerOnLoad])

  const onRefresh = () => {
    if (retry) {
      retry()
      if (spinnerOnLoad) {
        setRefreshing(true)
      }
    }
  }

  if ((!hasData && loading) || (loadIfNotEmpty && loading)) {
    return (
      <View style={[styles.centered, loadingContainerStyle]}>
        <View style={[loadingStyle]}>
          <ActivityIndicator />
          {loadingText && (
            <Small style={[styles.loadingText, loadingTextStyle]}>
              {loadingText}
            </Small>
          )}
        </View>
      </View>
    )
  }

  if (!loading && !hasData && !isEmpty(error)) {
    const message = parseError(error)
    return <ErrorState message={message} />
  }

  if (!hasData) {
    return (
      <EmptyState
        title={emptyStateTitle}
        message={emptyStateMessage}
        action={emptyStateAction}
        actionTitle={emptyStateActionTitle}
        icon={emptyStateIcon}
      />
    )
  }

  return (
    <ListComponent
      sections={data}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      {...props}
    />
  )
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: 'gray',
    marginTop: 10,
  },
})
