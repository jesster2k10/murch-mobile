import {useEffect} from 'react'
import {useSelector} from 'react-redux'
import selectors from '../store/selectors'
import {useFormikContext} from 'formik'

const CountrySelection = () => {
  const {setFieldValue} = useFormikContext()
  const selection = useSelector(selectors.countrySelection)
  useEffect(() => {
    const country = {
      code: selection?.code,
      name: selection?.name,
    }
    setFieldValue('country', country)
  }, [selection])

  return null
}

export default CountrySelection
