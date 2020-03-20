import React, {PureComponent} from 'react'
import {
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  Animated,
  TouchableOpacity,
  TextStyle,
} from 'react-native'
import Icon from 'react-native-vector-icons/AntDesign'
import {VStack} from 'components/layout'
import {Bold, Small} from 'components/typography'
import {metrics} from 'theme/metrics'
import colors from 'theme/colors'
import isEmpty from 'lodash/isEmpty'
import {fonts} from 'theme'

interface FormGroupProps {
  title?: string
  message?: string
  children?: React.ReactNode
  childrenStyle?: StyleProp<ViewStyle>
  titleStyle?: any
  bordered?: boolean
  error?: any
  required?: boolean
  style?: StyleProp<ViewStyle>
  aside?: React.ReactNode
  disabled?: boolean
  collapsible?: boolean
  expanded?: boolean
  onTitlePress?: () => void
  messageStyle?: StyleProp<TextStyle>
}

export class FormGroup extends PureComponent<FormGroupProps> {
  public state = {
    scaleOpacity: new Animated.Value(1),
  }

  // eslint-disable-next-line react/static-property-placement
  public static defaultProps = {
    expanded: false,
  }

  public componentDidUpdate = ({expanded: wasExpanded}: FormGroupProps) => {
    const {expanded} = this.props
    if (wasExpanded !== expanded) {
      const {scaleOpacity} = this.state
      Animated.timing(scaleOpacity, {
        toValue: expanded ? 1 : 0,
        duration: 150,
      }).start()
    }
  }

  public render(): JSX.Element {
    const {
      title,
      message,
      children,
      childrenStyle,
      bordered = false,
      titleStyle: titleStyles = fonts.medium,
      error,
      style,
      aside,
      disabled,
      collapsible = false,
      onTitlePress,
      expanded,
      messageStyle = fonts.small,
    } = this.props
    const {scaleOpacity} = this.state
    const hasError = !isEmpty(error)
    const hasMessage = !isEmpty(message)
    const titleStyle = [
      hasError ? styles.errorTitle : {},
      disabled ? {color: '#BAB7B7'} : {},
      titleStyles,
    ]
    return (
      <VStack style={[bordered ? styles.bordered : {}, style]}>
        <View style={[styles.container]}>
          {title && (
            <TouchableOpacity
              onPress={disabled ? undefined : onTitlePress}
              activeOpacity={disabled ? 1 : 0.8}>
              <View style={[styles.titleContainer]}>
                <Bold style={[titleStyle, hasError ? styles.error : {}]}>
                  {title}
                </Bold>
                <View style={styles.titleAside}>
                  {collapsible && !disabled ? (
                    <Icon
                      name={expanded ? 'up' : 'down'}
                      size={16}
                      color={colors.headings}
                      style={titleStyle}
                    />
                  ) : null}
                  {aside}
                </View>
              </View>
            </TouchableOpacity>
          )}
          {hasMessage ? (
            <View style={styles.messageContainer}>
              <Small style={[styles.message, messageStyle]}>{message}</Small>
            </View>
          ) : null}
          {hasError && (
            <View>
              <Small style={[styles.message, messageStyle, styles.error]}>
                {error}
              </Small>
            </View>
          )}
        </View>
        {!disabled && (
          <Animated.View
            style={[
              styles.children,
              childrenStyle,
              collapsible ? {opacity: scaleOpacity} : {},
              collapsible && !expanded ? styles.unexpandedChildren : {},
            ]}>
            {collapsible && !expanded ? undefined : children}
          </Animated.View>
        )}
      </VStack>
    )
  }
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: metrics.containerPadding,
    paddingTop: 15,
    backgroundColor: colors.background,
    width: '100%',
  },
  titleContainer: {
    marginBottom: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  children: {
    paddingHorizontal: -metrics.containerPadding,
    width: '100%',
    backgroundColor: colors.background,
  },
  unexpandedChildren: {
    marginTop: 5,
  },
  bordered: {
    borderBottomColor: colors.dirtysnow,
    borderBottomWidth: 0.5,
    paddingBottom: 8,
    marginBottom: 20,
  },
  errorTitle: {
    color: colors.danger,
  },
  titleAside: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    height: '100%',
  },
  messageContainer: {
    marginTop: 5,
  },
  message: {
    ...fonts.small,
    lineHeight: fonts.small.fontSize * 1.55,
  },
  error: {
    color: colors.danger,
  },
})
