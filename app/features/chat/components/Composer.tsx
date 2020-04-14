import React from 'react'
import {StyleSheet} from 'react-native'
import {Fade} from 'components'
import {
  Composer as GiftedComposer,
  ComposerProps,
} from 'react-native-gifted-chat'
import {colors, fontFamilies} from 'theme'
import isEmpty from 'lodash/isEmpty'
import {rfs} from 'utils/rfs'
import {renderActions} from './Actions'

const Composer = (props: ComposerProps) => {
  const {text} = props

  return (
    <>
      <GiftedComposer
        {...props}
        textInputStyle={styles.input}
        placeholderTextColor={colors.placeholder}
      />
      {/* <Fade
        visible={isEmpty(text)}
        style={styles.actionContainer}
        direction="left">
        {renderActions()}
      </Fade> */}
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
    marginLeft: 0,
  },
  action: {
    fontSize: rfs(16),
  },
  actionContainer: {
    marginTop: 2.5,
    marginLeft: 4,
    marginRight: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  photoLibrary: {
    marginTop: 3,
    fontSize: rfs(23),
  },
  gif: {
    borderWidth: 2.25,
    fontSize: rfs(16),
    borderRadius: 5,
    marginLeft: 6,
  },
  offer: {
    borderWidth: 2.25,
    fontSize: rfs(14.5),
    borderRadius: 5,
    marginLeft: 3,
    paddingHorizontal: 6,
  },
})
