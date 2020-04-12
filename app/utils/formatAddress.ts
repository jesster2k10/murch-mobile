import {AddressRow_address} from 'generated/AddressRow_address.graphql'

const formatAddress = ({
  firstName,
  lastName,
  company,
  line1,
  line2,
  city,
  postalCode,
  country,
  state,
}: AddressRow_address) => {
  let title: string = ''
  let address: string = ''

  if (firstName) {
    title = firstName
  }
  if (lastName) {
    title = `${title} ${lastName}`
  }
  if (company) {
    title = `${company}\r\n${title}`
  }
  if (!firstName && !lastName && !company) {
    title = line1
  }

  if (title !== line1) {
    address = line1
  }

  if (line2) {
    address = address.length > 1 ? `${address}\r\n${line2}` : line2
  }
  if (city) {
    address = `${address}\r\n${city}`
  }
  if (state) {
    address = `${address}\r\n${state}`
  }
  if (postalCode) {
    address = `${address}\r\n${postalCode}`
  }
  if (country) {
    address = `${address}\r\n${country.name}`
  }

  return {
    title,
    address,
  }
}

export default formatAddress
