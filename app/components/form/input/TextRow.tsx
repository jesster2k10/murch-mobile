import React from 'react'
import {StyleSheet} from 'react-native'
import {Row, Icon} from 'components/layout'
import {metrics, fonts} from 'theme'

interface TextRowProps {
  title?: string
  message?: string
  small?: boolean
  renderFooter?: () => React.ReactNode
  onPress?: () => void
}

const TextRow = ({title, small, onPress, message}: TextRowProps) => {
  const disclosure = onPress && <Icon type="antd" icon="right" size={15} />
  return (
    <Row
      title={title}
      style={styles.container}
      message={message}
      titleStyle={!small ? fonts.body : fonts.small}
      onPress={onPress}
      aside={disclosure}
    />
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: metrics.containerPadding,
  },
})

export default TextRow
