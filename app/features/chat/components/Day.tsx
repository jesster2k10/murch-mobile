import React from 'react'
import {StyleSheet} from 'react-native'
import {Day, DayProps} from 'react-native-gifted-chat'
import {fonts} from 'theme'
import omit from 'lodash/omit'

export const renderDay = (props: DayProps<any>) => (
  <Day
    {...props}
    textStyle={omit(fonts.captionUppercase, 'color') as any}
    containerStyle={styles.dayContainer}
  />
)

const styles = StyleSheet.create({
  dayContainer: {
    marginBottom: 15,
    marginTop: 15,
  },
})
