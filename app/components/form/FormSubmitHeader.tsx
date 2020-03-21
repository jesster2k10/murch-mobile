/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect} from 'react'
import {ActivityIndicator} from 'react-native'
import {useNavigation} from '@react-navigation/native'
import {useFormikContext} from 'formik'
import shallowEqual from 'shallowequal'
import {
  NavigationButton,
  NavigationButtons,
} from 'components/buttons/NavigationButton'

interface FormSubmitHeaderProps {
  loading?: boolean
}

const FormSubmitHeader = ({loading}: FormSubmitHeaderProps) => {
  const {setOptions} = useNavigation()
  const {handleSubmit, values, initialValues} = useFormikContext()
  const checkRight = (
    <NavigationButtons>
      <NavigationButton icon="check" onPress={handleSubmit} />
    </NavigationButtons>
  )

  useEffect(() => {
    const changed = !shallowEqual(values, initialValues)
    if (changed) {
      setOptions({
        headerRight: () => checkRight,
      })
    } else {
      setOptions({
        headerRight: () => null,
      })
    }
  }, [values, initialValues])

  useEffect(() => {
    if (loading) {
      setOptions({
        headerRight: () => (
          <NavigationButtons>
            <ActivityIndicator />
          </NavigationButtons>
        ),
        headerLeft: () => null,
      })
    } else {
      setOptions({
        headerRight: () => checkRight,
        headerLeft: () => (
          <NavigationButtons>
            <NavigationButton type="back" />
          </NavigationButtons>
        ),
      })
    }
  }, [loading])

  return null
}

export default FormSubmitHeader
