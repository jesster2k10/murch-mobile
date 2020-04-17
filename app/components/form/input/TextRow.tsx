import React from 'react'
import {StyleSheet} from 'react-native'
import {Row, Icon} from 'components/layout'
import {metrics} from 'theme'
import styled, {useTheme} from 'styled-components/native'
import {Small, Text} from 'components/typography'

interface TextRowProps {
  title?: string
  message?: string | React.ReactNode
  small?: boolean
  renderFooter?: () => React.ReactNode
  onPress?: () => void
  error?: string
  titleStyle?: any
  messageStyle?: any
  icon?: string
  iconType?: any
  value?: string | React.ReactNode
  display?: 'block' | 'inline'
}

const TextRow = ({
  title,
  small,
  onPress,
  message,
  error,
  titleStyle,
  messageStyle: messageStyleOverride,
  icon,
  iconType = 'feather',
  renderFooter,
  value,
  display = 'block',
}: TextRowProps) => {
  const {fontStyles: fonts, danger} = useTheme()
  const messageStyle = [
    !small ? fonts.body : fonts.small,
    messageStyleOverride,
    error ? {color: danger} : null,
  ]
  const disclosure = (
    <Disclosure>
      {display === 'inline' && message ? (
        <Text style={messageStyle}>{message}</Text>
      ) : null}
      {React.isValidElement(value)
        ? value
        : value && <Small>{String(value)}</Small>}
      {onPress && <Icon type="antd" icon="right" size={15} />}
    </Disclosure>
  )
  const renderIcon = () => {
    if (!icon) return null
    return <Icon type={iconType} icon={icon} size={small ? 18 : 23} />
  }
  return (
    <Row
      title={title}
      style={styles.container}
      message={error || (display === 'block' && message)}
      messageStyle={messageStyle}
      titleStyle={[
        !small ? fonts.body : fonts.small,
        titleStyle,
        error ? {color: danger} : null,
      ]}
      onPress={onPress}
      aside={disclosure}
      image={renderIcon()}
      renderFooter={renderFooter}
    />
  )
}

const Disclosure = styled.View`
  flex-direction: row;
`

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: metrics.containerPadding,
  },
})

export default TextRow
