import {useContext} from 'react'
import {RootStoreContext} from '../stores/root'

export default function useStore() {
  const context = useContext(RootStoreContext)
  return context
}
