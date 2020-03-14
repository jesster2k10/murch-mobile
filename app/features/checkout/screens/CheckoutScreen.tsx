import React from 'react'
import {StyleSheet} from 'react-native'
import {HeaderScrollView, NavigationButton} from 'components'

const CheckoutScreen = () => {
  return (
    <HeaderScrollView
      title="Checkout"
      headerContainerStyle={styles.header}
      headerLeft={<NavigationButton type="close" />}>
      <></>
    </HeaderScrollView>
  )
}

const styles = StyleSheet.create({
  header: {height: 65},
})

export default CheckoutScreen
