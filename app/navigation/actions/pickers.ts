import {navigate} from '../service'
import {routes} from '../routes'

const defaultCountryPickerConfig = {}

const openCountryPicker = (
  key: string,
  config = defaultCountryPickerConfig,
) => {
  return navigate(routes.pickers.country, {
    key,
    config,
  })
}

export default {openCountryPicker}
