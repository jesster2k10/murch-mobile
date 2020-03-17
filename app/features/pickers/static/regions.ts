import {countries, CountryWithFlag} from './countries'

interface Region {
  name: string
  countryCodes: string[]
  countries: CountryWithFlag[]
}

type RawRegion = Omit<Region, 'countries'>

export const europe = {
  name: 'Europe',
  countryCodes: [
    // top countries
    'IE',
    'GB',
    'DE',
    'FR',
    'ES',
    // rest
    'AL',
    'AD',
    'AM',
    'AT',
    'BY',
    'BE',
    'BA',
    'BG',
    'CH',
    'CY',
    'CZ',
    'DK',
    'EE',
    'FO',
    'FI',
    'GE',
    'GI',
    'GR',
    'HU',
    'HR',
    'IS',
    'IT',
    'LT',
    'LU',
    'LV',
    'MC',
    'MK',
    'MT',
    'NO',
    'NL',
    'PO',
    'PT',
    'RO',
    'RU',
    'SE',
    'SI',
    'SK',
    'SM',
    'TR',
    'UA',
    'VA',
  ],
}

export const unitedStates = {
  name: 'US & Canada',
  countryCodes: ['US', 'UM', 'CA'],
}

export const oceania = {
  name: 'Ociana',
  countryCodes: [
    'ASM',
    'AU',
    'CK',
    'TL',
    'FJ',
    'PF',
    'GU',
    'KI',
    'MH',
    'FM',
    'NR',
    'NC',
    'NZ',
    'NU',
    'NF',
    'MP',
    'PW',
    'PG',
    'PN',
    'WS',
    'SB',
    'TK',
    'TV',
    'VU',
  ],
}

export const southAmerica: RawRegion = {
  name: 'South America',
  countryCodes: JSON.parse(
    '["AIA","AR","AW","BS","BB","BZ","BM","BO","BR","VG","CA","KY","CL","CO","CR","CU","CW","DM","DO","EC","SV","FK","GL","GP","GT","GY","HT","HN","JM","MX","MS","NI","PA","PY","PE","PR","BL","KN","LC","MF","PM","VC","SR","TT","US","UY","VE"]',
  ),
}

export const regions: Region[] = [
  europe,
  unitedStates,
  oceania,
  southAmerica,
].map(region => ({
  ...region,
  countries: countries.filter(item => region.countryCodes.includes(item.code)),
}))
