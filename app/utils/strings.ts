import {StyleProp, TextStyle, StyleSheet} from 'react-native'
import {ParseShape} from 'react-native-parsed-text'
import {fonts, fontFamilies} from '../theme/fonts'

export enum ParsePatternType {
  URL = 'URL',
  EMAIL = 'EMAIL',
  USERNAME = 'USERNAME',
  HASHTAG = 'HASHTAG',
  PHONE = 'PHONE',
}

export type ParsePatternHandler = (
  type: ParsePatternType,
  text: string,
  matchIndex: number,
) => void

export const defaultParseHandler = (type: ParsePatternType, text: string) => {
  switch (type) {
    case ParsePatternType.HASHTAG:
      break
  }
}

export function withCount(str: string, count: number) {
  return `${str} ${count > 1 ? `(${count})` : ''}`
}

export function titleCase(item: string = '') {
  const str = item || ''
  return str
    .toLowerCase()
    .split(' ')
    .map(
      word =>
        word
          .toLowerCase()
          .charAt(0)
          .toUpperCase() + word.toLowerCase().slice(1),
    )
    .join(' ')
}

export function truncate(
  str: string,
  length: number = 100,
  delim: string | undefined = '...',
) {
  if (str.length > length) {
    return str.substring(0, length - delim.length) + delim
  } else {
    return str
  }
}

export function parsePatterns(
  handler?: ParsePatternHandler,
  baseStyle: StyleProp<TextStyle> = fonts.paragraph,
): ParseShape[] {
  const parseHandler = handler || function() {}
  const flattenedBaseStyle = StyleSheet.flatten(baseStyle)
  const styles = StyleSheet.create({
    url: {
      ...flattenedBaseStyle,
      fontFamily: fontFamilies.medium,
    },
    phone: {
      ...flattenedBaseStyle,
      fontFamily: fontFamilies.medium,
    },
    email: {
      ...flattenedBaseStyle,
      fontFamily: fontFamilies.medium,
    },
    username: {
      ...flattenedBaseStyle,
      fontFamily: fontFamilies.medium,
    },
    hashTag: {
      ...flattenedBaseStyle,
      fontFamily: fontFamilies.medium,
    },
  })

  const handle = (type: ParsePatternType) => (text: string, index: number) =>
    parseHandler(type, text, index)

  return [
    {type: 'url', style: styles.url, onPress: handle(ParsePatternType.URL)},
    {
      type: 'phone',
      style: styles.phone,
      onPress: handle(ParsePatternType.PHONE),
    },
    {
      type: 'email',
      style: styles.email,
      onPress: handle(ParsePatternType.EMAIL),
    },
    {
      pattern: /\[(@[^:]+):([^\]]+)\]/i,
      style: styles.username,
      onPress: handle(ParsePatternType.USERNAME),
    },
    {
      pattern: /#(\w+)/,
      style: styles.hashTag,
      onPress: handle(ParsePatternType.HASHTAG),
    },
  ]
}

export function padLeft(string: string | number, pad: string, length: number) {
  return (new Array(length + 1).join(pad) + string).slice(-length)
}
