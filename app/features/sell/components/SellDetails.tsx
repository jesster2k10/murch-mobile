import React, {useState} from 'react'
import {Form, TagInputRow} from 'components'
import {fonts} from 'theme'
import {useFormikContext} from 'formik'
import isEmpty from 'lodash/isEmpty'
import TitleSuggestions from './TitleSuggestions'
import PlaceholderImageGrid from './PlaceholderImageGrid'
import {SellFormSchema} from '../forms/schema'

const {InputRow, Group} = Form
const FEE_PERCENTAGE = 7.5 / 100

const SellDetails = () => {
  const {values, setFieldValue} = useFormikContext<SellFormSchema>()
  const [tagText, setTagText] = useState()
  const [priceReturn, setPriceReturn] = useState()
  const handlePriceChange = (text: string, price: number) => {
    setFieldValue('price', text)
    setPriceReturn(Math.round((price * FEE_PERCENTAGE) / 100))
  }
  const moneyMaskOptions = {
    precision: 2,
    separator: '.',
    delimiter: ',',
    unit: '$',
    suffixUnit: '',
  }
  return (
    <>
      <TitleSuggestions />
      <InputRow
        name="description"
        title="Description"
        placeholder="Some fancy description"
        message="Keep your descriptions short and sweet"
        numberOfLines={999}
        multiline
      />
      <InputRow
        name="price"
        title="Selling Price"
        placeholder="$0.00"
        keyboardType="number-pad"
        maskType="money"
        message={priceReturn}
        options={moneyMaskOptions}
        onChangeText={handlePriceChange}
        masked
      />
      <InputRow
        name="compareAtPrice"
        title="Compare At Price"
        placeholder="$0.00"
        keyboardType="number-pad"
        maskType="money"
        options={moneyMaskOptions}
        masked
      />
      <Group
        title="Images & Videos"
        message="Add up to 6 images or videos to your listing"
        titleStyle={fonts.input}>
        <PlaceholderImageGrid />
      </Group>
      <TagInputRow
        value={values.tags}
        text={tagText}
        onChangeText={setTagText}
        onChange={tags => setFieldValue('tags', tags)}
        placeholder="Add a tag"
        message="Add up to 10 relevant tags"
        title="Tags"
        max={10}
      />
    </>
  )
}

export default SellDetails
