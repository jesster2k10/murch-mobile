import {createReducer} from '@reduxjs/toolkit'

interface ListingReducerState {
  variations: {option: {name: string; handle: string}; values: string}[]
}

const initialState: ListingReducerState = {
  variations: [],
}

const ListingReducer = createReducer(initialState, {})

export default ListingReducer
