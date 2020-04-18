import React, {useState, useEffect} from 'react'
import {
  FlatList,
  FlatListProps,
  RefreshControl,
  Animated,
  View,
  ActivityIndicator,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native'
import isEmpty from 'lodash/isEmpty'
import get from 'lodash/get'
import SortableList from 'react-native-sortable-list'
import {nodesFromConnection} from 'utils/connections'
import {parseError} from 'utils/errors'
import Small from 'components/typography/Small'
import {useTheme} from 'styled-components'
import {EmptyState} from '../states/EmptyState'
import {ErrorState} from '../states/ErrorState'

interface Props {
  emptyStateTitle?: string
  emptyStateMessage?: string
  emptyStateActionTitle?: string
  emptyStateIcon?: string
  emptyStateIconType?: string
  emptyStateAction?: () => void
  emptyStateActionIcon?: string
  emptyStateActionIconType?: string
  emptyStateIconVisible?: boolean
  emptyStateStyle?: StyleProp<ViewStyle>
  loading?: boolean
  loadIfNotEmpty?: boolean
  loadingText?: string
  loadingTextStyle?: StyleProp<TextStyle>
  loadingContainerStyle?: StyleProp<ViewStyle>
  loadingStyle?: StyleProp<ViewStyle>
  Loader?: any
  error?: Error | Error[] | string
  errorMessage?: string
  retry?: (() => void) | null
  fetchMore?: () => void
  fetchMoreLoading?: boolean
  connection?: any
  spinnerOnLoad?: boolean
  animated?: boolean
  showRefreshControl?: boolean
  type?: 'list' | 'draggable'
}

interface DraggableListProps {
  onChangeOrder?: (order: string[]) => void
}

export type ListProps<T> = Props &
  Partial<FlatListProps<T>> &
  DraggableListProps

export function List<T>({
  data = [],
  emptyStateTitle,
  emptyStateMessage,
  emptyStateActionTitle,
  emptyStateAction,
  emptyStateIcon,
  emptyStateIconType,
  emptyStateIconVisible,
  emptyStateStyle,
  loading = false,
  loadingText,
  loadingTextStyle,
  loadingContainerStyle,
  loadingStyle,
  error,
  retry,
  connection,
  errorMessage,
  fetchMore,
  fetchMoreLoading,
  ListFooterComponent,
  spinnerOnLoad = false,
  loadIfNotEmpty = false,
  animated = false,
  showRefreshControl = true,
  Loader,
  type = 'list',
  style,
  keyExtractor = (item: any, index: number) => get(item, 'id', String(index)),
  ...props
}: ListProps<T>) {
  const {background: backgroundColor} = useTheme()
  const [refreshing, setRefreshing] = useState(false)
  const [endReachedDuringMomentum, setEndReachedDuringMomentum] = useState(
    false,
  )
  const BaseListComponent = type === 'draggable' ? SortableList : FlatList
  const ListComponent = animated
    ? Animated.createAnimatedComponent(BaseListComponent)
    : BaseListComponent
  const listData = nodesFromConnection(data, connection)
  const hasData = !isEmpty(listData)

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

  const renderRow = ({data, active, index}: any) => {
    if (!props.renderItem) return
    return props.renderItem({
      item: {
        ...data,
        active,
      },
      index,
    } as any)
  }

  const onMomentumScrollBegin = (event: any) => {
    if (props.onMomentumScrollBegin) {
      props.onMomentumScrollBegin(event)
    }

    setEndReachedDuringMomentum(false)
  }

  const onEndReached = (info: any) => {
    if (props.onEndReached) {
      props.onEndReached(info)
    }

    if (!endReachedDuringMomentum && fetchMore) {
      fetchMore()
      setEndReachedDuringMomentum(true)
    }
  }

  const renderFooter = () => {
    return (
      <>
        {ListFooterComponent}
        {fetchMoreLoading && (
          <View style={styles.loadingFooter}>
            <ActivityIndicator size="small" color="gray" />
          </View>
        )}
      </>
    )
  }

  if ((!hasData && loading) || (loadIfNotEmpty && loading)) {
    if (Loader) {
      return <Loader />
    }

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

  if (!hasData && !isEmpty(error)) {
    const message = errorMessage || parseError(error)
    return <ErrorState retry={retry} message={message} loading={loading} />
  }

  if (!hasData) {
    return (
      <EmptyState
        title={emptyStateTitle}
        message={emptyStateMessage}
        action={emptyStateAction}
        actionTitle={emptyStateActionTitle}
        icon={emptyStateIcon}
        hideIcon={!emptyStateIconVisible}
        iconType={emptyStateIconType}
        onRefresh={onRefresh}
        loading={loading}
        style={emptyStateStyle}
      />
    )
  }

  return (
    <ListComponent
      {...props}
      data={listData}
      refreshControl={
        showRefreshControl ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : null
      }
      onMomentumScrollBegin={onMomentumScrollBegin}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
      ListFooterComponent={renderFooter}
      renderRow={renderRow}
      keyExtractor={keyExtractor}
      maintainVisibleContentPosition={{
        minIndexForVisible: 1,
      }}
      style={[{backgroundColor}, style]}
    />
  )
}

List.defaultProps = {
  keyExtractor: (item: any, index: number) => `${get(item, 'id', index)}`,
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
  },
  loadingFooter: {
    position: 'relative',
    width: '100%',
    paddingVertical: 20,
    marginTop: 10,
    marginBottom: 10,
  },
  loadingText: {
    color: 'gray',
    marginTop: 10,
  },
})
