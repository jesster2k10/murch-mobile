import React, {forwardRef} from 'react'
import styled, {css} from 'styled-components/native'
import isEmpty from 'lodash/isEmpty'
import {TextInputMaskProps, TextInputMask} from 'react-native-masked-text'
import {rfs} from 'utils/rfs'
import {colors} from 'theme'
import {BaseInputProps, Title, Row, Message} from './Base'
import {Platform} from 'react-native'

export type InputRowProps = {
  masked?: boolean
  maskType?: TextInputMask['type']
  value?: string | number
} & BaseInputProps &
  Partial<Omit<TextInputMaskProps, 'type'>>

const InputRow = forwardRef(
  (
    {
      style,
      contentContainerStyle,
      title,
      error,
      message,
      masked = false,
      inputStyle,
      titleStyle,
      maskType,
      ...props
    }: InputRowProps,
    ref,
  ) => {
    const hasError = !isEmpty(error)
    const hasMessage = !isEmpty(message) || hasError
    const displayMessage = hasError ? error : message
    const Input: any = masked ? MaskedInput : TextInput

    return (
      <Container style={style}>
        <Column style={contentContainerStyle}>
          {title ? (
            <Title hasError={hasError} style={titleStyle}>
              {title}
            </Title>
          ) : null}
          <Input
            {...props}
            ref={ref}
            style={inputStyle}
            placeholderTextColor={colors.placeholder}
            hasError={hasError}
            type={maskType}
          />
        </Column>
        {hasMessage && (
          <MessageContainer>
            <Message hasError={hasError}>{displayMessage}</Message>
          </MessageContainer>
        )}
      </Container>
    )
  },
)

const Container = styled.View``

const Column = styled(Row)`
  flex-direction: column;
`

const MaskedInput = styled<any>(TextInputMask)`
  font-size: ${rfs(12)}px;
  ${({theme}) => theme.fontStyles.body}
  ${({hasError, theme}) =>
    hasError &&
    css`
      color: ${theme.dangerDark};
    `}
`

const TextInput = styled.TextInput<any>`
  ${({theme}) => theme.fontStyles.body}
  font-size: ${rfs(12)}px;
  ${({hasError, theme}) =>
    hasError &&
    css`
      color: ${theme.dangerDark};
    `}
  ${({multiline}) =>
    multiline &&
    css`
      font-size: ${rfs(11.5)}px;
      line-height: ${rfs(18)}px;
    `}
  ${Platform.OS === 'android' &&
    css`
      margin-bottom: -10px;
    `}
`

const MessageContainer = styled.View`
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  padding-bottom: ${({theme}) => theme.containerPadding}px;
  padding-top: 10px;
`

export default InputRow
