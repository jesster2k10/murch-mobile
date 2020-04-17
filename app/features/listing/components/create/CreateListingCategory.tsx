import React, {useEffect} from 'react'
import {useSelector} from 'react-redux'
import {useFormikContext} from 'formik'
import {Form} from 'components'
import {useTheme} from 'styled-components'
import {CategoriesActions} from 'navigation/actions'
import selectors from '../../store/selectors'

const MAX_CATEGORIES = 1
const CreateListingCategory = () => {
  const {fontStyles: fonts} = useTheme()
  const {setFieldValue} = useFormikContext()
  const selectedCategory = useSelector(selectors.create.selectedCategories)
  const handlePress = () => {
    CategoriesActions.goToCategories('createListing', MAX_CATEGORIES)
  }

  useEffect(() => {
    if (!selectedCategory) {
      setFieldValue('categoryId', [])
    } else {
      setFieldValue('categoryId', [selectedCategory.relay_id])
    }
  }, [selectedCategory])

  return (
    <Form.TextRow
      title="Category"
      onPress={handlePress}
      message={selectedCategory?.nested_name}
      messageStyle={fonts.small}
      titleStyle={fonts.small}
    />
  )
}

export default CreateListingCategory
