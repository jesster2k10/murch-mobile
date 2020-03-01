import React, {PureComponent} from 'react'
import Modal from 'react-native-modal'
import {StyleSheet, ActivityIndicator, StatusBar, View} from 'react-native'
import {Small} from 'components/typography'

interface SpinnerOverlayProps {
  visible: boolean
  onHide?: () => void
}

export class SpinnerOverlay extends PureComponent<SpinnerOverlayProps> {
  render() {
    const {visible, onHide} = this.props
    return (
      <Modal
        isVisible={visible}
        style={styles.modal}
        onModalHide={onHide}
        animationIn="fadeIn"
        animationOut="fadeOut"
        useNativeDriver>
        <StatusBar barStyle="dark-content" />
        <View style={styles.progressHud}>
          <ActivityIndicator size="large" />
          <Small style={styles.message}>Loading</Small>
        </View>
      </Modal>
    )
  }
}

const styles = StyleSheet.create({
  modal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 0,
  },
  progressHud: {
    backgroundColor: 'white',
    width: 90,
    height: 90,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: 'rgba(0, 0, 0, 0.1)',
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  message: {
    paddingTop: 5,
    color: 'grey',
  },
})
