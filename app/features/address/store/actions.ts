import {createAction} from '@reduxjs/toolkit'

type Destination = 'checkout'
type PickerPayload = {destination: Destination; address?: any}

export default {
  picker: {
    selectAddress: createAction<PickerPayload>('address/selectAddress'),
    clearSelection: createAction<PickerPayload>('address/clearSelection'),
  },
}
