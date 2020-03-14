import React, {useState} from 'react'
import {Form, TagInputRow, TextRow, TagCollection} from 'components'
import {fonts} from 'theme'
import {CategoriesActions} from 'navigation/actions'
import TitleSuggestions from './TitleSuggestions'
import PlaceholderImageGrid from './PlaceholderImageGrid'
import useForm from '../forms/useForm'
import styled from 'styled-components/native'

const {InputRow, Group} = Form
const FEE_PERCENTAGE = 7.5 / 100

const SellDetails = () => {
  const {values, setFieldValue, errors} = useForm()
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
  const renderCategories = () => (
    <TagContainer>
      <TagCollection
        tags={values.categories}
        titleExtractor={item => item.nestedName}
        keyExtractor={item => item.id}
        theme="monochrome"
      />
    </TagContainer>
  )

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
      {/* <InputRow
        name="compareAtPrice"
        title="Compare At Price"
        placeholder="$0.00"
        keyboardType="number-pad"
        maskType="money"
        options={moneyMaskOptions}
        masked
      /> */}
      <TextRow
        title="Categories"
        message={renderCategories()}
        onPress={CategoriesActions.goToCategories}
        error={errors.categories}
        small
      />
      <Group
        title="Images & Videos"
        message="Add up to 6 images or videos to your listing"
        titleStyle={fonts.input}>
        <PlaceholderImageGrid />
      </Group>
      {/* <TagInputRow
        value={values.tags}
        text={tagText}
        onChangeText={setTagText}
        onChange={tags => setFieldValue('tags', tags)}
        placeholder="Add a tag"
        message="Add up to 10 relevant tags"
        title="Tags"
        max={10}
      /> */}
    </>
  )
}

const TagContainer = styled.View`
  margin-top: 8px;
  margin-bottom: -5px;
`

export default SellDetails
