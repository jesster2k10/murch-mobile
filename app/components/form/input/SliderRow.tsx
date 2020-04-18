import React from 'react'
import {View, TextInputProps, Platform} from 'react-native'
import {FormikProps} from 'formik'
import isEmpty from 'lodash/isEmpty'
import RangeSlider, {
  RangeSliderProps,
} from '@jesster2k10/react-native-range-slider'
import styled, {css, useTheme} from 'styled-components/native'
import {Column, Title, Message, MessageContainer, BaseInputProps} from './Base'

type SliderRowProps = {
  type?: 'range' | 'slider'
  name?: string
  minName?: string
  maxName?: string
  min?: number
  max?: number
  step?: number
  style?: object
  formik?: FormikProps<any>
} & RangeSliderProps &
  Omit<BaseInputProps, keyof TextInputProps>

const SliderRow = ({
  type = 'range',
  maxName,
  minName,
  message,
  title,
  error,
  titleStyle,
  style,
  formik,
  onChange,
  contentContainerStyle,
  ...props
}: SliderRowProps) => {
  const {fontStyles: fonts, borderColor, paragraphs} = useTheme()
  const hasError = !isEmpty(error)
  const hasMessage = !isEmpty(message) || hasError
  const displayMessage = hasError ? error : message
  const handleChange = (min: number, max: number) => {
    if (formik) {
      if (type === 'range' && minName && maxName) {
        formik.setFieldValue(maxName, max)
        formik.setFieldValue(minName, min)
      }
    } else {
      onChange && onChange(min, max)
    }
  }

  return (
    <View style={[]}>
      <Column style={contentContainerStyle}>
        {title ? (
          <Title hasError={hasError} style={titleStyle}>
            {title}
          </Title>
        ) : null}
        <Slider
          {...props}
          handleColor={borderColor}
          tintColorBetweenHandles="red"
          maxLabelColor={paragraphs}
          maxLabelFont={fonts.small.fontFamily}
          minLabelFont={fonts.small.fontFamily}
          minLabelColor={paragraphs}
          onChange={handleChange}
          style={style}
          hasMessage={hasMessage}
        />
      </Column>
      {hasMessage && (
        <MessageContainer>
          <Message hasError={hasError}>{displayMessage}</Message>
        </MessageContainer>
      )}
    </View>
  )
}

const Slider = styled(RangeSlider)<{hasMessage: boolean}>`
  ${Platform.select({
    ios: css`
      margin-top: 30px;
      margin-bottom: 10px;
      flex: 1;
      width: 100%;
      height: 20px;
      ${({hasMessage}: any) =>
        hasMessage &&
        css`
          height: 30px;
        `}
    `,
    android: css`
      margin-top: 10px;
      margin-bottom: -20px;
      margin-left: -10px;
      width: ${({theme}) => theme.screenWidth - 20};
    `,
  })}
`

export default SliderRow
