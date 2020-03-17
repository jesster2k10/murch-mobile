import React, {useCallback} from 'react'
import {useDispatch} from 'react-redux'
import {Small, Button} from 'components'
import styled from 'styled-components/native'
import {CountryWithFlag} from '../static/countries'
import actions from '../store/actions'

interface RegionProps {
  title: string
  data: CountryWithFlag[]
  key: string
  multipleSelection?: boolean
}

const Region = ({
  title,
  data: countries,
  key,
  multipleSelection = false,
}: RegionProps) => {
  const dispatch = useDispatch()
  const selectAll = useCallback(() => {
    dispatch(actions.countryPicker.selectCountries({countries, key}))
  }, [dispatch, countries, key])

  return (
    <Container>
      <Title>{title}</Title>
      {multipleSelection && (
        <Button theme="monochrome-bordered" size="small" onPress={selectAll}>
          Select All
        </Button>
      )}
    </Container>
  )
}

const Container = styled.View`
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  padding-top: 10px;
  padding-bottom: 10px;
  background-color: ${({theme}) => theme.background};
  ${({theme}) => theme.borderBottom};
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`

const Title = styled(Small)`
  font-family: ${({theme}) => theme.fonts.medium};
`

export default Region
