import React from 'react'
import {StyleSheet} from 'react-native'
import {Row, Icon} from 'components/layout'
import {metrics, fonts, colors} from 'theme'
import styled from 'styled-components/native'
import {Small} from 'components/typography'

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
}

const TextRow = ({
  title,
  small,
  onPress,
  message,
  error,
  titleStyle,
  messageStyle,
  icon,
  iconType = 'feather',
  renderFooter,
  value,
}: TextRowProps) => {
  const disclosure = (
    <Disclosure>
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
      message={error || message}
      messageStyle={[
        !small ? fonts.body : fonts.small,
        messageStyle,
        error ? {color: colors.danger} : null,
      ]}
      titleStyle={[
        !small ? fonts.body : fonts.small,
        titleStyle,
        error ? {color: colors.danger} : null,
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
