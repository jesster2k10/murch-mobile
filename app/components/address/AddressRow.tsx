import React from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import {AddressRow_address} from 'generated/AddressRow_address.graphql'
import {TagCollection} from 'components/tags/TagCollection'
import CheckRow from 'components/form/input/CheckRow'
import TextRow from 'components/form/input/TextRow'
import formatAddress from 'utils/formatAddress'
import {useTheme} from 'styled-components'

interface AddressRowProps {
  address: AddressRow_address
  selectable?: boolean
  selected?: any | null
  onSelect?: (address: AddressRow_address, selected: boolean) => void
  showActions?: boolean
}

const AddressRow = ({
  address,
  selectable = true,
  selected,
  onSelect,
  showActions = true,
}: AddressRowProps) => {
  const {title, address: message} = formatAddress(address)
  const {fontStyles: fonts} = useTheme()
  const renderFooter = () => {
    if (!showActions) return null
    return <TagCollection tags={['Edit', 'Remove']} />
  }

  if (selectable && onSelect) {
    return (
      <CheckRow
        title={title}
        message={message}
        titleStyle={fonts.medium}
        messageStyle={fonts.small}
        value={selected?.id === address.id}
        onChange={(value) => onSelect(address, value)}
      />
    )
  }

  return (
    <TextRow
      title={title}
      message={message}
      titleStyle={fonts.medium}
      messageStyle={fonts.small}
      renderFooter={renderFooter}
    />
  )
}

export default createFragmentContainer(AddressRow, {
  address: graphql`
    fragment AddressRow_address on Address {
      id
      line1
      line2
      firstName
      lastName
      company
      city
      postalCode
      country {
        code
        name
      }
      state
    }
  `,
})
