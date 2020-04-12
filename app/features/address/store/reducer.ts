/* eslint-disable no-param-reassign */
import {createReducer} from '@reduxjs/toolkit'
import {AddressRow_address} from 'generated/AddressRow_address.graphql'
import actions from './actions'

const {picker} = actions

interface State {
  selected: Record<string, AddressRow_address | null>
}

const initialState: State = {
  selected: {},
}

export default createReducer(initialState, {
  [picker.selectAddress.type]: (state, {payload: {destination, address}}) => {
    state.selected[destination] = address
  },
  [picker.clearSelection.type]: (state, {payload: {destination}}) => {
    state.selected[destination] = null
  },
})
