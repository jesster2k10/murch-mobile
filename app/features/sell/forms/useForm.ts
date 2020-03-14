import {useEffect} from 'react'
import {useFormikContext} from 'formik'
import {useSelector} from 'react-redux'
import uniqBy from 'lodash/uniqBy'
import {SellForm} from './schema'
import selectors from '../store/selectors'

function useForm() {
  const formikProps = useFormikContext<SellForm>()
  const categories = useSelector(selectors.categories)
  useEffect(() => {
    const uniqueCategories = uniqBy(categories, item => item.id)
    formikProps.setFieldValue('categories', uniqueCategories)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categories])

  return {
    ...formikProps,
    categories,
  }
}

export default useForm
