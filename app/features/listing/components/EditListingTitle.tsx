import {useEffect} from 'react'
import {useNavigation} from '@react-navigation/native'
import {truncate} from 'utils/strings'
import {useFormikContext} from 'formik'
import {EditListingForm} from '../forms/edit'

const EditListingTitle = () => {
  const {values} = useFormikContext<EditListingForm>()
  const {setOptions} = useNavigation()

  useEffect(() => {
    setOptions({
      title: truncate(`Edit ${values.title}`, 35),
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values.title])

  return null
}

export default EditListingTitle
