import React from 'react'
import {View, Text, ListRenderItemInfo} from 'react-native'

export type SearchQueryType =
  | 'all'
  | 'listings'
  | 'profiles'
  | 'categories'
  | 'tags'

interface SearchModalRouteProps {
  type: SearchQueryType
}

const SearchModalRoute = ({type}: SearchModalRouteProps) => {
  const renderItem = ({item}: ListRenderItemInfo<any>) => {
    switch (type) {
      case 'all':
        return <SearchItem result={item} />
      case 'listings':
        return <ListingRow onPress={goToListing} listing={item} />
      case 'profiles':
        return <ProfileRow profile={item} />
      case 'categories':
        return <CategoryRow category={item} />
      default:
        return null
    }
  }

  return (
    <View>
      <Text></Text>
    </View>
  )
}

export default SearchModalRoute
