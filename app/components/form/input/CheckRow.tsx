import React from 'react'
import {StyleSheet} from 'react-native'
import {Row, Icon} from 'components/layout'
import {metrics, fonts} from 'theme'

export interface CheckRowProps {
  title: string
  message?: string
  messageStyle?: any
  titleStyle?: any
  small?: boolean
  value: boolean
  onChange: (checked: boolean) => void
  renderFooter?: () => React.ReactNode
}

const CheckRow = ({
  title,
  small,
  onChange,
  message,
  value: checked,
  messageStyle,
  titleStyle,
}: CheckRowProps) => {
  const disclosure = checked && (
    <Icon type="ion-icons" icon="ios-checkmark" size={24} />
  )
  return (
    <Row
      title={title}
      style={styles.container}
      message={message}
      titleStyle={[!small ? fonts.body : fonts.small, titleStyle]}
      messageStyle={messageStyle}
      onPress={() => onChange(!checked)}
      aside={disclosure}
    />
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: metrics.containerPadding,
  },
})

export default CheckRow
