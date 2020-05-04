import get from 'lodash/get'
import set from 'lodash/set'
import isEmpty from 'lodash/isEmpty'
import omit from 'lodash/omit'

export class ApplicationError extends Error {
  constructor(
    message: string,
    protected code: string,
    protected detail: Record<string, any> = {},
  ) {
    super(message)
  }
}

export function apiErrorHandler(response?: any) {
  let errorMessage = get(
    response,
    'error.message',
    'Failed to complete request',
  )

  const errorCode = get(response, 'error.code', 'DomainError')
  const errorDetail = get(response, 'error.detail', {})

  let parsedDetail = errorDetail

  console.log(errorMessage)

  if (errorCode === 'ValidationError') {
    parsedDetail = omit(
      Object.entries(errorDetail).reduce((initial, [attribute, messages]) => {
        return set(initial, attribute, messages)
      }, {}),
      ['message'],
    )

    if (isEmpty(errorMessage)) {
      errorMessage = Object.entries(parsedDetail)
        .map(([key, value]) => {
          if (!isEmpty(key) && !isEmpty('value')) {
            return `${key} ${value}`
          }
          return ''
        })
        .join(', ')
    }
  }

  return new ApplicationError(errorMessage, errorCode, parsedDetail)
}

export function parseError(
  error?: Error | Error[] | string | string[] | null,
): string {
  const defaultErrorMessage = 'Failed to fetch data'

  if (Array.isArray(error)) {
    const primalError = error[0]
    if (primalError instanceof Error) return primalError.message
    return primalError
  }

  if (error && error instanceof Error) {
    return error.message
  }

  if (typeof error === 'string') {
    return error
  }

  return defaultErrorMessage
}
