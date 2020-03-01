import currencyjs from 'currency.js'
import get from 'lodash/get'
import {currencies} from '../lib/currencies'

export function currencySymbol(currency?: Currency) {
  const code = get(currency, 'code', 'USD')
  // @ts-ignore
  const {symbol} = currencies[code.toUpperCase()]
  return symbol
}

const DEFAULT_CURRENCY = 'USD'

export function formatMoney(
  cents: number | string | null | undefined = 0,
  currency?: string,
) {
  const code = currency || DEFAULT_CURRENCY
  const amount = Number(cents)

  // @ts-ignore
  const {symbol} = currencies[code.toUpperCase()]
  return currencyjs(amount / 100, {symbol}).format(true)
}
