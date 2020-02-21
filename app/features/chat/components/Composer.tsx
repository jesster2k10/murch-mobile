import React from 'react'
import {StyleSheet} from 'react-native'
import {IconButton, Fade} from 'components'
import {
  Composer as GiftedComposer,
  ComposerProps,
} from 'react-native-gifted-chat'
import {colors, fontFamilies} from 'theme'
import isEmpty from 'lodash/isEmpty'
import {rfs} from 'utils/rfs'

const Composer = (props: ComposerProps) => {
  const {text} = props
  return (
    <>
      <Fade
        visible={isEmpty(text)}
        style={styles.actionContainer}
        direction="left">
        <IconButton icon="plus" type="feather" size={rfs(18)} />
      </Fade>
      <GiftedComposer
        {...props}
        textInputStyle={styles.input}
        placeholderTextColor={colors.placeholder}
      />
    </>
  )
}

export const renderComposer = (props: ComposerProps) => {
  return <Composer {...props} />
}

const styles = StyleSheet.create({
  input: {
    fontSize: rfs(12),
    fontFamily: fontFamilies.regular,
    letterSpacing: -0.1,
    lineHeight: rfs(12) * 1.5,
    paddingTop: -(rfs(12) * 1.5),
    marginLeft: 4,
  },
  action: {
    fontSize: rfs(16),
  },
  actionContainer: {
    marginTop: 8,
    marginLeft: 4,
    marginRight: 2,
  },
})
