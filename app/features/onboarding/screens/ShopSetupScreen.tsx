import React, {useCallback} from 'react'
import {useSelector, useDispatch} from 'react-redux'
import {useNavigation} from '@react-navigation/native'
import {
  NavigationButtons,
  NavigationButton,
  MultiStep,
  Container,
} from 'components'
import Preferences from '../components/Preferences'
import Customize from '../components/Customize'
import SetupPayments from '../components/SetupPayments'
import Review from '../components/Review'
import selectors from '../store/selectors'
import actions from '../store/actions'
import validationSchema from '../form/validation'
import {OnboardingForm} from '../form/schema'
import useSetupStore from '../hooks/useSetupStore'

const steps = [
  {
    key: 'customize',
    title: 'Shop Details',
    component: <Customize />,
    requiredFields: ['name', 'avatarBlobId'],
  },
  {
    key: 'settings',
    title: 'Shop Settings',
    component: <Preferences />,
    requiredFields: [
      'shopAttributes.currency',
      'shopAttributes.countryCode',
      'shopAttributes.isoLanguage',
    ],
  },
  {
    key: 'payments',
    title: 'Setup Payments',
    component: <SetupPayments />,
    requiredFields: ['stripe.country', 'stripe.first_name', 'stripe.last_name'],
  },
  {
    key: 'review',
    title: 'Review',
    component: <Review />,
  },
]

const ShopSetupScreen = () => {
  const {setOptions} = useNavigation()
  const page = useSelector(selectors.page)
  const initialValues = useSelector(selectors.form)
  const {setupStore} = useSetupStore()
  const dispatch = useDispatch()
  const handlePageChange = useCallback(
    (newPage: number, values: OnboardingForm) => {
      dispatch(actions.setValues(values))
      dispatch(actions.setPage(newPage))
    },
    [dispatch],
  )

  setOptions({
    headerLeft: () => (
      <NavigationButtons>
        <NavigationButton type="back" />
      </NavigationButtons>
    ),
  })

  return (
    <Container>
      <MultiStep
        steps={steps}
        page={page}
        onChangePage={handlePageChange}
        onSubmit={setupStore}
        initialValues={initialValues}
        validationSchema={validationSchema}
        validateOnBlur
        validateOnChange
      />
    </Container>
  )
}

export default ShopSetupScreen
