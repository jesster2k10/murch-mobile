import React, {useState} from 'react'
import {View, Text} from 'react-native'
import {getStatusBarHeight} from 'react-native-iphone-x-helper'

interface SearchModalProps {
  searchBarHeight?: number
  visible: boolean
}

const SearchModal = ({searchBarHeight = 50, visible}: SearchModalProps) => {
  const [index, setIndex] = useState(0)
  const topOffset = searchBarHeight + getStatusBarHeight(true) - 10
  const renderScene = ({route: {type}}: any) => {
    return <SearchModalRoute type={type} />
  }

  return (
    <View>
      <Text></Text>
    </View>
  )
}

export default SearchModal
