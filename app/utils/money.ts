import currencyjs from 'currency.js'
import currencies from '../config/static/isoCurrencies'

export function currencySymbol(code: String) {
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
