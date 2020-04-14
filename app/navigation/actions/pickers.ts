import {navigate} from '../service'
import {routes} from '../routes'

const defaultCountryPickerConfig = {}

const defaultPhotoPickerConfig = {
  actionTitle: 'Select',
  maxItems: 12,
}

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
    config,
  })

const openAddressPicker = (key: 'checkout') => {
  return navigate(routes.pickers.address, {
    key,
  })
}

export default {openCountryPicker, openPhotoPicker, openAddressPicker}
