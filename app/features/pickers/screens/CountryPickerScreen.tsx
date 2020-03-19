import React, {useCallback} from 'react'
import {useNavigation, useRoute} from '@react-navigation/native'
import {
  NavigationButtons,
  NavigationButton,
  Container,
  List,
  CheckRow,
  SectionedList,
} from 'components'
import {ListRenderItemInfo, SectionListData} from 'react-native'
import {useDispatch, useSelector} from 'react-redux'
import countries, {CountryWithFlag} from '../static/countries'
import {regions} from '../static/regions'
import selectors from '../store/selectors'
import actions from '../store/actions'
import Region from '../components/Region'

const {
  countryPicker: {clearSelection, selectCountry, removeCountry},
} = actions

type CountryPickerConfig = {
  key: string
  sectioned?: boolean
  small?: boolean
  multipleSelection?: boolean
}

const CountryPickerScreen = () => {
  const {params: routeParams = {}} = useRoute()
  const {setOptions, goBack} = useNavigation()
  const {
    key,
    sectioned = true,
    small = true,
    multipleSelection = false,
  } = routeParams as CountryPickerConfig

  const dispatch = useDispatch()
  const selection = useSelector(selectors.countryPicker.selection(key))
  const select = useCallback(
    (country: CountryWithFlag) => {
      if (!multipleSelection) {
        dispatch(clearSelection({key}))
      }
      dispatch(selectCountry({country, key}))
    },
    [dispatch, key, multipleSelection],
  )

  const remove = useCallback(
    (country: CountryWithFlag) => dispatch(removeCountry({country, key})),
    [dispatch, key],
  )

  setOptions({
    headerLeft: () => (
      <NavigationButtons>
        <NavigationButton type="close" />
      </NavigationButtons>
    ),
  })

  const renderSectionHeader = ({
    section: {title, data},
  }: SectionListData<CountryWithFlag>) => {
    return (
      <Region
        title={title}
        data={data}
        key={key}
        multipleSelection={multipleSelection}
      />
    )
  }

  const renderItem = ({item}: ListRenderItemInfo<CountryWithFlag>) => {
    const handleChange = (checked: boolean) => {
      if (checked) {
        select(item)
        if (!multipleSelection) {
          goBack()
        }
      } else {
        remove(item)
      }
    }

    return (
      <CheckRow
        title={`${item.emoji} ${item.name}`}
        small={small}
        value={selection.includes(item)}
        onChange={handleChange}
      />
    )
  }

  const renderList = () => {
    if (sectioned) {
      return (
        <SectionedList
          sections={regions.map(i => ({
            title: i.name,
            key: i.name,
            data: i.countries,
          }))}
          renderItem={renderItem}
          renderSectionHeader={renderSectionHeader}
          keyExtractor={item => item.code}
        />
      )
    }

    return (
      <List
        data={countries}
        renderItem={renderItem}
        keyExtractor={item => item.code}
      />
    )
  }

  return <Container>{renderList()}</Container>
}

export default CountryPickerScreen
