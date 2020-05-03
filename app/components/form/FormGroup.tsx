import React, {useState, useEffect} from 'react'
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
import {VStack} from 'components/layout/Stack'
import {Bold, Small} from 'components/typography'
import {metrics} from 'theme/metrics'
import isEmpty from 'lodash/isEmpty'
import {useTheme} from 'styled-components'

export interface FormGroupProps {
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

const FormGroup = ({
  title,
  message,
  children,
  childrenStyle,
  bordered = false,
  titleStyle: titleStyles,
  error,
  style,
  aside,
  disabled,
  collapsible = false,
  onTitlePress,
  expanded,
  messageStyle: messageStyleOverride,
}: FormGroupProps) => {
  const {
    background: backgroundColor,
    headings,
    danger,
    fontStyles: fonts,
    borderBottom,
    borderTop,
  } = useTheme()
  const [scaleOpacity] = useState(new Animated.Value(1))
  const hasError = !isEmpty(error)
  const hasMessage = !isEmpty(message)
  const titleStyle = [
    hasError ? {color: danger} : {},
    disabled ? {color: '#BAB7B7'} : {},
    titleStyles,
  ]
  const messageStyle = [
    {...fonts.small, lineHeight: fonts.small.fontSize * 1.55},
    messageStyleOverride,
  ]
  const borderedStyle = [borderBottom, borderTop]

  useEffect(() => {
    Animated.timing(scaleOpacity, {
      toValue: expanded ? 1 : 0,
      duration: 150,
      useNativeDriver: false,
    }).start()
  }, [expanded])

  return (
    <VStack style={[bordered ? borderedStyle : {}, style]}>
      <View style={[styles.container, {backgroundColor}]}>
        {title ? (
          <TouchableOpacity
            onPress={disabled ? undefined : onTitlePress}
            activeOpacity={disabled ? 1 : 0.8}>
            <View style={[styles.titleContainer]}>
              <Bold style={[titleStyle, hasError ? {color: danger} : {}]}>
                {title}
              </Bold>
              <View style={styles.titleAside}>
                {collapsible && !disabled ? (
                  <Icon
                    name={expanded ? 'up' : 'down'}
                    size={16}
                    color={headings}
                    style={titleStyle}
                  />
                ) : null}
                {aside}
              </View>
            </View>
          </TouchableOpacity>
        ) : null}
        {hasMessage ? (
          <View style={styles.messageContainer}>
            <Small style={[messageStyle]}>{message}</Small>
          </View>
        ) : null}
        {hasError && (
          <View>
            <Small style={[messageStyle, {color: danger}]}>{error}</Small>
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
            {backgroundColor},
          ]}>
          {collapsible && !expanded ? undefined : children}
        </Animated.View>
      )}
    </VStack>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: metrics.containerPadding,
    width: '100%',
  },
  titleContainer: {
    paddingTop: 15,
    marginBottom: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  children: {
    paddingHorizontal: -metrics.containerPadding,
    width: '100%',
  },
  unexpandedChildren: {
    marginTop: 5,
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
})

export {FormGroup}
