import {AddressSelectors} from 'features/address'

export default {
  selectedAddress: AddressSelectors.picker.selected('checkout'),
}
