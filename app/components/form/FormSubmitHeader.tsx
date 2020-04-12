/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect} from 'react'
import {ActivityIndicator, Alert} from 'react-native'
import {useNavigation} from '@react-navigation/native'
import {useFormikContext} from 'formik'
import shallowEqual from 'shallowequal'
import {
  NavigationButton,
  NavigationButtons,
} from 'components/buttons/NavigationButton'
import {goBack} from 'navigation/service'

interface FormSubmitHeaderProps {
  loading?: boolean
  leftType?: 'close' | 'back'
  rightType?: 'check' | 'next'
  confirmation?: boolean
}

const FormSubmitHeader = ({
  loading,
  leftType = 'back',
  rightType = 'check',
  confirmation,
}: FormSubmitHeaderProps) => {
  const {setOptions} = useNavigation()
  const {handleSubmit, values, initialValues} = useFormikContext()
  const checkRight = (
    <NavigationButtons>
      <NavigationButton icon={rightType} onPress={handleSubmit} />
    </NavigationButtons>
  )
  const confirmGoingBack = () => {
    if (!confirmation) {
      return goBack()
    }

    Alert.alert(
      'Unsaved Changes',
      'Are you sure you want to leave? All your changes will be lost',
      [
        {text: 'Ok', style: 'destructive', onPress: () => goBack()},
        {text: 'Cancel', style: 'cancel'},
      ],
    )
  }

  useEffect(() => {
    setOptions({
      headerRight: () => <></>,
    })
  }, [])

  useEffect(() => {
    const changed = !shallowEqual(values, initialValues)
    if (changed) {
      setOptions({
        headerRight: () => checkRight,
        headerLeft: () => (
          <NavigationButtons>
            <NavigationButton type={leftType} onPress={confirmGoingBack} />
          </NavigationButtons>
        ),
      })
    } else {
      setOptions({
        headerRight: () => <></>,
      })
    }
  }, [values, initialValues, leftType])

  useEffect(() => {
    if (loading) {
      setOptions({
        headerRight: () => (
          <NavigationButtons>
            <ActivityIndicator />
          </NavigationButtons>
        ),
        headerLeft: () => <></>,
      })
    } else {
      setOptions({
        headerRight: () => checkRight,
        headerLeft: () => (
          <NavigationButtons>
            <NavigationButton type={leftType} />
          </NavigationButtons>
        ),
      })
    }
  }, [loading, leftType])

  return null
}

export default FormSubmitHeader
