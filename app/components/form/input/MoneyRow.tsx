import React, {createRef, useEffect, useCallback} from 'react'
import {FormikProps} from 'formik'
import get from 'lodash/get'
import isoCurrencies from 'static/isoCurrencies'
import InputRow, {InputRowProps} from './InputRow'

export type MoneyRowProps = InputRowProps & {
  currency?: string | null
  name: string
  formik?: FormikProps<any>
}

const MoneyRow = ({
  currency = 'USD',
  name,
  onChangeText,
  value: text,
  formik,
  ...props
}: MoneyRowProps) => {
  const textKey = `__${name}_text`
  const inputRef = createRef<any>()

  const handleTextChange = useCallback(
    (text: string) => {
      if (formik) {
        formik.setFieldValue(textKey, text)
        formik.setFieldValue(name, inputRef.current?.getRawValue() * 100)
      } else if (onChangeText) {
        onChangeText(text)
      }
    },
    [name, inputRef, onChangeText, formik],
  )

  useEffect(() => {
    const newValue = inputRef.current?.getRawValue() * 100
    if (formik && formik.values[name] !== newValue) {
      formik.setFieldValue(name, newValue)
    }
  }, [formik?.values[textKey]])
  const value = formik
    ? get(formik.values, textKey, get(formik.values, name, text))
    : text

  return (
    <InputRow
      {...props}
      ref={inputRef}
      keyboardType="number-pad"
      maskType="money"
      options={{
        precision: 2,
        separator: '.',
        delimiter: ',',
        unit: isoCurrencies[currency ?? 'USD']?.symbol,
        suffixUnit: '',
      }}
      onChangeText={handleTextChange}
      value={String(value)}
      masked
    />
  )
}

export default MoneyRow
