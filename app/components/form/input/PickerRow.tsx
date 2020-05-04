import React from 'react'
import PickerSelect, {Item} from 'react-native-picker-select'
import styled, {useTheme} from 'styled-components/native'
import isEmpty from 'lodash/isEmpty'
import {TextInputProps, Platform} from 'react-native'
import {rfs} from 'theme/rfs'
import {Icon} from '../../layout'
import {MessageContainer, Message, Row, Title} from './Base'

export type PickerRowProps = {
  title?: string
  titleStyle?: any
  message?: string
  messageStyle?: object
  style?: object
  contentContainerStyle?: object
  items: Item[]
  value?: any
  error?: string | null
  onChange?: (value: any) => void
  onChangeText?: (value: any) => void
} & Omit<TextInputProps, 'value' | 'onChange' | 'onChangeText'>

const PickerRow = ({
  items,
  title,
  titleStyle,
  error,
  message,
  messageStyle,
  style,
  contentContainerStyle,
  onChange,
  onChangeText,
  value,
  ...textInputProps
}: PickerRowProps) => {
  const {
    background: backgroundColor,
    fontStyles: fonts,
    borderTop,
    borderBottom,
  } = useTheme()
  const hasError = !isEmpty(error)
  const hasMessage = !isEmpty(message) || hasError
  const displayMessage = hasError ? error : message
  const handleChange = (changedValue: any) => {
    const handler = onChange || onChangeText
    if (handler) {
      handler(changedValue)
    }
  }

  const pickerSelectStyles = {
    viewContainer: {
      flex: 1,
      ...Platform.select({
        android: {
          marginBottom: -10,
          marginLeft: -5,
          marginRight: -5,
          marginTop: -5,
        },
      }),
    },
    inputIOS: {
      ...fonts.body,
      fontSize: rfs(12),
      marginTop: 3.5,
    },
    inputAndroid: {
      ...fonts.body,
      fontSize: rfs(12),
      marginTop: 3.5,
    },
    done: {
      ...fonts.medium,
    },
    doneDepressed: {
      ...fonts.medium,
    },
    modalViewBottom: {
      backgroundColor,
    },
    modalViewMiddle: {
      backgroundColor,
      ...borderBottom,
      ...borderTop,
    },
    itemStyle: {
      ...fonts.body,
      fontWeight: 'normal',
    },
  }

  return (
    <Container style={style}>
      <Column style={contentContainerStyle}>
        {title ? (
          <Title hasError={hasError} style={titleStyle}>
            {title}
          </Title>
        ) : null}
        <Input>
          <PickerSelect
            items={items}
            textInputProps={textInputProps}
            onValueChange={(newValue) => handleChange(newValue)}
            value={value}
            style={pickerSelectStyles}
            pickerProps={{
              itemStyle: pickerSelectStyles.itemStyle,
            }}
          />
          {Platform.OS === 'ios' && (
            <Disclosure icon="chevron-down" type="feather" />
          )}
        </Input>
      </Column>
      {hasMessage && (
        <MessageContainer>
          <Message hasError={hasError} style={messageStyle}>
            {displayMessage}
          </Message>
        </MessageContainer>
      )}
    </Container>
  )
}

const Container = styled.View``

const Column = styled(Row)`
  flex-direction: column;
`

const Input = styled.View`
  flex-direction: row;
`

const Disclosure = styled(Icon)`
  font-size: ${({theme}) => theme.rfs(12)};
`

export default PickerRow
