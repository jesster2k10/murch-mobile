import React, {useEffect} from 'react'
import {useSelector} from 'react-redux'
import {useFormikContext} from 'formik'
import {Form} from 'components'
import {fonts} from 'theme'
import {CategoriesActions} from 'navigation/actions'
import selectors from '../../store/selectors'

const MAX_CATEGORIES = 1
const CreateListingCategory = () => {
  const {setFieldValue} = useFormikContext()
  const selection = useSelector(selectors.create.selectedCategories)
  const selectedCategory = selection && selection[0]
  const handlePress = () => {
    CategoriesActions.goToCategories('createListing', MAX_CATEGORIES)
  }

  useEffect(() => {
    if (!selectedCategory) {
      setFieldValue('categoryIds', [])
    } else {
      setFieldValue('categoryIds', [selectedCategory.id])
    }
  }, [selectedCategory])

  return (
    <Form.TextRow
      title="Category"
      onPress={handlePress}
      message={selectedCategory?.name}
      messageStyle={fonts.small}
    />
  )
}

export default CreateListingCategory
