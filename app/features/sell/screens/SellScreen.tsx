import React, {useState} from 'react'
import {
  MultiStep,
  Container,
  NavigationButtons,
  NavigationButton,
} from 'components'
import {useSelector} from 'react-redux'
import {Step} from 'components/form/MultiStep'
import {View} from 'react-native'
import {useNavigation} from '@react-navigation/native'
import SellDetails from '../components/SellDetails'
import SellPrice from '../components/SellPrice'
import selectors from '../store/selectors'
import validationSchema from '../forms/validation'

const STEPS: Step<any>[] = [
  {
    key: 'details',
    component: <SellDetails />,
    title: 'Details',
    requiredFields: ['title', 'description', 'price', 'categories'],
  },
  {
    key: 'variants',
    component: <SellPrice />,
    title: 'Variants',
  },
  {
    key: 'shipping',
    component: <View />,
    title: 'Shipping',
  },
  {
    key: 'review',
    component: <View />,
    title: 'Review',
  },
]

const SellScreen = () => {
  const [page, setPage] = useState(0)
  const {setOptions} = useNavigation()
  const initialValues = useSelector(selectors.form)

  setOptions({
    headerLeft: () => (
      <NavigationButtons>
        <NavigationButton type="close" />
      </NavigationButtons>
    ),
    headerRight: () => (
      <NavigationButtons>
        <NavigationButton>Bulk</NavigationButton>
      </NavigationButtons>
    ),
  })

  return (
    <Container>
      <MultiStep
        steps={STEPS}
        page={page}
        onChangePage={setPage}
        onSubmit={console.log}
        initialValues={initialValues}
        validationSchema={validationSchema}
      />
    </Container>
  )
}

export default SellScreen
