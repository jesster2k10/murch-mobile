import currencyjs from 'currency.js'
import get from 'lodash/get'
import {currencies} from '../lib/currencies'

interface Currency {
  code: string
}

export function currencySymbol(currency?: Currency) {
  const code = get(currency, 'code', 'USD')
  // @ts-ignore
  const {symbol} = currencies[code.toUpperCase()]
  return symbol
}

export function formatMoney(
  cents: number | string,
  currency: string | Currency = 'USD',
) {
  const code = typeof currency === 'string' ? currency : currency.code
  const amount = Number(cents)

  // @ts-ignore
  const {symbol} = currencies[code.toUpperCase()]
  return currencyjs(amount / 100, {symbol}).format(true)
}
