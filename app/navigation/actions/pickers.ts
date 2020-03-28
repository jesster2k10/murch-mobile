import {navigate} from '../service'
import {routes} from '../routes'

const defaultCountryPickerConfig = {}

const defaultPhotoPickerConfig = {}

const openCountryPicker = (
  key: string,
  config = defaultCountryPickerConfig,
) => {
  return navigate(routes.pickers.country, {
    key,
    config,
  })
}

const openPhotoPicker = (
  key: 'inbox' | 'createListing',
  config = defaultPhotoPickerConfig,
) =>
  navigate(routes.pickers.photo, {
    key,
    ...config,
  })

export default {openCountryPicker, openPhotoPicker}
