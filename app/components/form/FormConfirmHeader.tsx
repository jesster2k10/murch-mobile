import React, {useEffect} from 'react'
import {Alert} from 'react-native'
import {useNavigation} from '@react-navigation/native'
import {useFormikContext} from 'formik'
import shallowEqual from 'shallowequal'
import {
  NavigationButton,
  NavigationButtons,
} from 'components/buttons/NavigationButton'
import {goBack} from 'navigation/service'

interface FormSubmitHeaderProps {
  type?: 'close' | 'back'
  title?: string
  message?: string
  waitForChanges?: boolean
}

const FormConfirmHeader = ({
  type = 'back',
  title = 'Unsaved Changes',
  message = 'Are you sure you want to leave? All your changes will be lost',
  waitForChanges = true,
}: FormSubmitHeaderProps) => {
  const {setOptions} = useNavigation()
  const {values, initialValues} = useFormikContext()
  const confirmGoingBack = () => {
    Alert.alert(title, message, [
      {text: 'Ok', style: 'destructive', onPress: () => goBack()},
      {text: 'Cancel', style: 'cancel'},
    ])
  }

  useEffect(() => {
    setOptions({
      headerRight: () => <></>,
    })
  }, [])

  useEffect(() => {
    if (!waitForChanges) return

    const changed = !shallowEqual(values, initialValues)
    if (changed) {
      setOptions({
        headerLeft: () => (
          <NavigationButtons>
            <NavigationButton type={type} onPress={confirmGoingBack} />
          </NavigationButtons>
        ),
      })
    } else {
      setOptions({
        headerRight: () => <></>,
      })
    }
  }, [values, initialValues, type, waitForChanges])

  useEffect(() => {
    if (waitForChanges) return
    setOptions({
      headerLeft: () => (
        <NavigationButtons>
          <NavigationButton type={type} onPress={confirmGoingBack} />
        </NavigationButtons>
      ),
    })
  }, [type, waitForChanges])

  return null
}

export default FormConfirmHeader
