import React, {useEffect} from 'react'
import {CreateListing_viewer} from 'generated/CreateListing_viewer.graphql'
import {Form, Button} from 'components'
import {useFormikContext, FieldArray} from 'formik'
import styled from 'styled-components/native'
import countries from 'features/pickers/static/countries'
import {fonts} from 'theme'
import {CreateListingForm, initialValues} from '../../forms/create'
import Section from '../misc/Section'
import isEmpty from 'lodash/isEmpty'

interface CreateListingShippingProps {
  viewer?: CreateListing_viewer | null
}

const {Group, PickerRow, SliderRow, MoneyRow} = Form

const CreateListingShipping = ({viewer}: CreateListingShippingProps) => {
  const {values, setFieldValue} = useFormikContext<CreateListingForm>()
  const blockStyle = {flex: 1}
  const currency = viewer?.shop?.currency

  const rateTitle = (rate: any, index: number) => {
    const name = countries.find(
      item => item.code === rate.destinationCountryCode,
    )?.name
    return `${index + 1}. ${name || ''}`
  }

  useEffect(() => {
    const originCountryCode = viewer?.shop?.country?.code
    setFieldValue(
      'shippingPolicy.originCountryCode',
      viewer?.shop?.country?.code,
    )
    if (isEmpty(values.shippingRates) && originCountryCode) {
      setFieldValue('shippingRates', [
        {destinationCountryCode: originCountryCode, rateType: 'free-shipping'},
      ])
    }
  }, [])

  return (
    <Section
      title="Shipping"
      message="Fill out the shipping options for this listing">
      <PickerRow
        name="shippingPolicy.originCountryCode"
        title="Dispatch Origin"
        message="The country you're shipping from"
        items={countries.map(country => ({
          label: country.name,
          value: country.code,
        }))}
      />
      <SliderRow
        title="Processing Time"
        min={1}
        max={14}
        step={1}
        minDistance={1}
        suffix=" days"
        minName="shippingPolicy.minProcessingDays"
        maxName="shippingPolicy.maxProcessingDays"
        message="How long does it take to ship the order once it has been placed."
      />
      <Group
        title="Shipping Rates"
        titleStyle={fonts.mediumSmall}
        message="Only customers in the countries you deliver to will be able to purchase"
        messageStyle={fonts.small}>
        <FieldArray name="shippingRates">
          {({remove, push}) => (
            <>
              {values.shippingRates.map((rate, index) => (
                <Rate
                  title={rateTitle(rate, index)}
                  aside={<Button onPress={() => remove(index)}>Remove</Button>}
                  key={`rate.${index}`}>
                  <PickerRow
                    name={`shippingRates.${index}.destinationCountryCode`}
                    title="Destination Country"
                    items={countries.map(country => ({
                      label: country.name,
                      value: country.code,
                    }))}
                  />
                  <PickerRow
                    title="What you'll charge"
                    name={`shippingRates.${index}.rateType`}
                    items={[
                      {label: 'Free Shipping', value: 'free-shipping'},
                      {label: 'Fixed Price Shipping', value: 'fixed-price'},
                    ]}
                  />
                  {rate.rateType === 'fixed-price' && (
                    <Split>
                      <MoneyRow
                        name={`shippingRates.${index}.primaryCost`}
                        title="One Item"
                        style={blockStyle}
                        currency={currency}
                      />
                      <MoneyRow
                        name={`shippingRates.${index}.secondaryCost`}
                        title="Additional Item"
                        style={blockStyle}
                        currency={currency}
                      />
                    </Split>
                  )}
                </Rate>
              ))}
              <Content>
                <Button onPress={() => push({})}>Add Rate</Button>
              </Content>
            </>
          )}
        </FieldArray>
      </Group>
    </Section>
  )
}

const Content = styled.View`
  padding: ${({theme}) => theme.containerPadding}px;
`

const Rate = styled(Group)``

const Split = styled.View`
  flex-direction: row;
`

export default CreateListingShipping
