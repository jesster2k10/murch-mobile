import React, {useState} from 'react'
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
}

const Variants = ({listing}: VariantsProps) => {
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >({})
  const [page, setPage] = useState(0)
  const onSelectOptionValue = (option: any, value: any) => {
    setSelectedOptions({
      ...selectedOptions,
      [option.position]: value,
    })
  }
  const chosenVariant = findVariant(listing.variants, selectedOptions)
  const nextVisible = !isEmpty(chosenVariant) && page === 0
  const left = page === 1 && (
    <NavigationButton icon="arrow-left" onPress={() => setPage(0)} />
  )

  return (
    <>
      <TopBar listing={listing} left={left}>
        {nextVisible && (
          <NavigationButton icon="arrow-right" onPress={() => setPage(1)} />
        )}
        {page === 1 && <NavigationButton type="close" />}
      </TopBar>
      {page === 0 && (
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
      )}
      <Fade visible={page === 1} direction="right">
        <PurchaseOptions listing={listing} hideTopBar />
      </Fade>
    </>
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
