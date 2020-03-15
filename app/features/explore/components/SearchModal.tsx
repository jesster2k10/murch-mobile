import React, {useState} from 'react'
import {StyleSheet} from 'react-native'
import {Fade, renderTabBar} from 'components'
import {TabView} from 'react-native-tab-view'

interface SearchModalProps {
  visible: boolean
}

const SearchModal = ({visible}: SearchModalProps) => {
  const [index, onChangeIndex] = useState(0)
  const routes = [
    {key: 'all', title: 'All', type: 'all'},
    {key: 'users', title: 'Users', type: 'users'},
    {key: 'items', title: 'Items', type: 'items'},
    {key: 'hashtags', title: 'Hashtags', type: 'tags'},
  ]
  const renderScene = () => <></>

  return (
    <Fade
      style={styles.container}
      visible={visible}
      duration="short"
      useNativeDriver>
      <TabView
        navigationState={{index, routes}}
        onIndexChange={onChangeIndex}
        renderTabBar={renderTabBar}
        renderScene={renderScene}
      />
    </Fade>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    backgroundColor: 'white',
    bottom: 0,
    top: 0,
    zIndex: 1000,
  },
  scene: {
    flex: 1,
  },
})

export default SearchModal
