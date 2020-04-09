import React, {useEffect} from 'react'
import {StyleSheet} from 'react-native'
import {graphql, createFragmentContainer} from 'react-relay'
import {ListingsHeader_category} from 'generated/ListingsHeader_category.graphql'
import {TagCollection} from 'components'
import {ListingActions} from 'navigation/actions'
import {useNavigation} from '@react-navigation/native'
import {headerStyle} from 'theme'

interface ListingsHeaderProps {
  category: ListingsHeader_category
}

const ListingsHeader = ({category}: ListingsHeaderProps) => {
  const {setOptions} = useNavigation()
  const styles = {
    list: {paddingHorizontal: 8},
  }

  useEffect(() => {
    setOptions({
      headerStyle: {
        ...StyleSheet.flatten(headerStyle),
        borderBottomWidth: 0
      }
    })
  }, [])

  return (
    <TagCollection
      tags={category.subcategories?.nodes}
      titleExtractor={category => category.name}
      keyExtractor={category => category.id}
      theme="monochrome"
      showsHorizontalScrollIndicator={false}
      selectedTheme="dark"
      listStyle={styles.list}
      onTagPress={ListingActions.goToCategory}
      scrollable
      small
    />
  )
}

export default createFragmentContainer(ListingsHeader, {
  category: graphql`
    fragment ListingsHeader_category on Category {
      id
      subcategories {
        nodes {
          id
          name
        }
      }
    }
  `,
})
