import {useEffect} from 'react'
import {useNavigation} from '@react-navigation/native'
import {truncate} from 'utils/strings'
import {useFormikContext} from 'formik'
import isEmpty from 'lodash/isEmpty'

interface ListingFormTitleProps {
  defaultTitle?: string
}

const ListingFormTitle = ({defaultTitle}: ListingFormTitleProps) => {
  const {values} = useFormikContext<EditListingForm | CreateListingForm>()
  const {setOptions} = useNavigation()

  useEffect(() => {
    setOptions({
      title: !isEmpty(values.title) ? truncate(values.title, 35) : defaultTitle,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values.title, defaultTitle])

  return null
}

export default ListingFormTitle
