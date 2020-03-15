import React, {useState, useEffect} from 'react'
import {
  Row,
  TagCollection,
  ListingRow,
  NavigationButton,
  Fade,
} from 'components'
import {Purchase_listing} from 'generated/Purchase_listing.graphql'
import styled from 'styled-components/native'
import isEmpty from 'lodash/isEmpty'
import findVariant from '../util/findVariant'
import TopBar from './TopBar'
import PurchaseOptions from './PurchaseOptions'

interface VariantsProps {
  listing: Purchase_listing
  onChooseVariant: (variant: any) => void
  chosenVariant: Purchase_listing['variants'][0] | null
}

const Variants = ({listing, onChooseVariant, chosenVariant}: VariantsProps) => {
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >({})
  const onSelectOptionValue = (option: any, value: any) => {
    setSelectedOptions({
      ...selectedOptions,
      [option.position]: value,
    })
  }
  useEffect(() => {
    const variant = findVariant(listing.variants, selectedOptions)
    onChooseVariant(variant)
  }, [selectedOptions, listing.variants])

  return (
    <Options>
      {listing.options?.map(option => {
        const tags = (
          <Values>
            <TagCollection
              theme="monochrome"
              selectedTheme="dark"
              tags={option.values}
              selected={selectedOptions[option.position] as any}
              onTagPress={value => onSelectOptionValue(option, value)}
            />
          </Values>
        )
        return <Row key={option.id} title={option.name} message={tags} />
      })}
      {!isEmpty(chosenVariant) && (
        <Footer>
          <ListingRow
            listing={listing}
            variant={chosenVariant}
            lineItem={null}
            touchable={false}
          />
        </Footer>
      )}
    </Options>
  )
}

const Options = styled.View`
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
`

const Values = styled.View`
  padding-top: 10px;
  margin-bottom: -5px;
`

const Footer = styled.View`
  margin-left: -${({theme}) => theme.containerPadding}px;
  margin-right: -${({theme}) => theme.containerPadding}px;
`

export default Variants
