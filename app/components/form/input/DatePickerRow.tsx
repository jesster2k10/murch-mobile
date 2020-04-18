import React from 'react'
import {View, TextInputProps} from 'react-native'
import isEmpty from 'lodash/isEmpty'
import styled, {useTheme} from 'styled-components/native'
import DatePicker, {DatePickerProps} from 'react-native-datepicker'
import {BaseInputProps, Row, Title, MessageContainer, Message} from './Base'

export type DatePickerRowProps = {
  value: Date
  error?: string
  setFieldValue?: (value: Date) => void
  setDate?: (date: Date) => void
} & Omit<BaseInputProps, keyof TextInputProps> &
  Partial<Omit<DatePickerProps, 'date' | 'onChangeDate'>>

const DatePickerRow = ({
  value,
  error,
  setFieldValue,
  setDate,
  title,
  contentContainerStyle,
  titleStyle,
  inputStyle,
  message,
  style,
  format = 'DD/MM/YYYY',
  ...props
}: DatePickerRowProps) => {
  const {
    fontStyles: fonts,
    placeholder,
    background: backgroundColor,
    backgroundAlt,
    borderColor,
  } = useTheme()
  const hasError = !isEmpty(error)
  const hasMessage = !isEmpty(message) || hasError
  const displayMessage = hasError ? error : message
  const handleChange = (_: string, date: Date) => {
    const handler = setFieldValue || setDate
    if (!handler) return
    handler(date)
  }
  const styles = {
    dateIcon: {
      opacity: 0,
    },
    dateText: {
      ...fonts.body,
    },
    inputContainer: {
      borderWidth: 0,
      padding: 0,
      margin: 0,
      marginTop: -10,
      marginLeft: -10,
    },
    placeholder: {
      ...fonts.body,
      color: placeholder,
    },
    confirm: {
      ...fonts.medium,
    },
    cancel: {
      ...fonts.body,
      color: 'grey',
    },
    datePicker: {
      backgroundColor,
      borderTopColor: borderColor,
    },
    toolbar: {
      backgroundColor: backgroundAlt,
    },
  }

  return (
    <View style={style}>
      <Column style={contentContainerStyle}>
        {title ? (
          <Title hasError={hasError} style={titleStyle}>
            {title}
          </Title>
        ) : null}
        <DatePicker
          {...props}
          date={value}
          style={[fonts.body, inputStyle]}
          cancelBtnText="Cancel"
          confirmBtnText="Confirm"
          format={format}
          customStyles={{
            dateIcon: styles.dateIcon,
            dateText: styles.dateText,
            dateInput: styles.inputContainer,
            placeholderText: styles.placeholder,
            btnTextConfirm: styles.confirm,
            btnTextCancel: styles.cancel,
            datePicker: styles.datePicker,
            datePickerCon: styles.toolbar,
          }}
          onDateChange={handleChange}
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

const Column = styled(Row)`
  flex-direction: column;
  padding-bottom: 0px;
`

export default DatePickerRow
