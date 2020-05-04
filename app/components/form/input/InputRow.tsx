import React, {forwardRef, useState, Fragment} from 'react'
import styled, {css} from 'styled-components/native'
import {Platform} from 'react-native'
import isEmpty from 'lodash/isEmpty'
import {TextInputMaskProps, TextInputMask} from 'react-native-masked-text'
import {rfs} from 'theme/rfs'
import {colors} from 'theme'
import {Icon} from '../../layout'
import {BaseInputProps, Title, Row, Message} from './Base'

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
      secureTextEntry,
      additionalError,
      ...props
    }: InputRowProps,
    ref,
  ) => {
    const err = additionalError || error
    const hasError = !isEmpty(err)
    const hasMessage = !isEmpty(message) || hasError
    const displayMessage = hasError ? err : message
    const Input: any = masked ? MaskedInput : TextInput
    const [textVisible, setTextVisible] = useState(!secureTextEntry)
    const InputComponent: any = secureTextEntry ? InputContainer : Fragment

    return (
      <Container style={style}>
        <Column style={contentContainerStyle}>
          {title ? (
            <Title hasError={hasError} style={titleStyle}>
              {title}
            </Title>
          ) : null}
          <InputComponent>
            <Input
              {...props}
              ref={ref}
              style={inputStyle}
              placeholderTextColor={colors.placeholder}
              hasError={hasError}
              type={maskType}
              secureTextEntry={!textVisible}
              block={secureTextEntry}
            />
            {secureTextEntry && (
              <Icon
                type="feather"
                onPress={() => setTextVisible(!textVisible)}
                icon={textVisible ? 'eye-off' : 'eye'}
                size={16}
              />
            )}
          </InputComponent>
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

const InputContainer = styled.View`
  flex-direction: row;
`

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
  /* ${({hasError, theme}) =>
    hasError &&
    css`
      color: ${theme.dangerDark};
    `} */
  ${({multiline}) =>
    multiline &&
    css`
      font-size: ${rfs(11.5)}px;
      line-height: ${rfs(18)}px;
    `}
  ${
    Platform.OS === 'android' &&
    css`
      margin-bottom: -10px;
    `
  }
  ${({block}) =>
    block &&
    css`
      flex: 1;
    `}
`

const MessageContainer = styled.View`
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  padding-bottom: ${({theme}) => theme.containerPadding}px;
  padding-top: 10px;
`

export default InputRow
