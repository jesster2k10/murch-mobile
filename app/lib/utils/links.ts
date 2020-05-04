import {Platform} from 'react-native'

export function websiteUrl(path: string) {
  // TODO: change to environment variable
  return `http://localhost:3000/${path}`
}

export const serializeQuery = (
  params: Record<string, any>,
  prefix?: string,
): string => {
  const query = Object.keys(params).map((key) => {
    const value = params[key]

    if (params.constructor === Array) key = `${prefix}[]`
    else if (params.constructor === Object) {
      key = prefix ? `${prefix}[${key}]` : key
    }

    if (typeof value === 'object') return serializeQuery(value, key)
    else return `${key}=${encodeURIComponent(value)}`
  })

  return [].concat.apply([], query as any[]).join('&')
}

export const uriEncode = (url: string, params: Record<string, any>): string => {
  const encodedParams = serializeQuery(params)
  return `${url}?${encodedParams}`
}

export const getDeepLink = (path = '') => {
  const scheme = 'murch'
  const prefix =
    Platform.OS === 'android' ? `${scheme}://my-host/` : `${scheme}://`
  return prefix + path
}
