import {createRef} from 'react'
import {StackActions, CommonActions} from '@react-navigation/native'

export const navigationRef = createRef<any>()

export function navigate(route: string, params: object) {
  navigationRef.current?.navigate({
    name: route,
    params,
  })
}

export function push(route: string, params: object) {
  navigationRef.current?.dispatch(StackActions.push(route, params))
}

export function goBack() {
  navigationRef.current?.dispatch(CommonActions.goBack())
}
