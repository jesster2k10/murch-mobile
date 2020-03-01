import React, {useRef} from 'react'
import {View, Text} from 'react-native'
import {Form} from 'components'
import {useFormikContext} from 'formik'
import isEmpty from 'lodash/isEmpty'

const {InputRow} = Form

const SellPrice = () => {
  const {values} = useFormikContext()
  const moneyRef = useRef<any>()
  const moneyValue = moneyRef.current?.getRawValue()
  const price = !isEmpty(moneyValue) && moneyValue
  const priceReturn = Math.round(price * (1 - 0.075) * 100) / 100
  const estimatedReturn =
    (!isEmpty(price) && `You will keep about ${priceReturn}`) || undefined

  return (
    <>
      <InputRow
        ref={moneyRef}
        name="price"
        title="Selling Price"
        placeholder="$0.00"
        message={estimatedReturn}
        keyboardType="number-pad"
        maskType="money"
        options={{
          precision: 2,
          separator: '.',
          delimiter: ',',
          unit: '$',
          suffixUnit: '',
        }}
        masked
      />
      <InputRow name="compareAtPrice" title="Compare At Price" />
    </>
  )
}

export default SellPrice
