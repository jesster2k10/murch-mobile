import isEmpty from 'lodash/isEmpty'
import {AxiosResponse, AxiosError} from 'axios'

/**
 * A service class for handling API errors
 */
class ErrorsService {
  constructor(
    protected readonly response?: AxiosResponse | null,
    protected readonly error?: AxiosError,
  ) {}

  get apiError() {
    const response = this.error?.response
    const error = response?.data?.error || {}

    if (isEmpty(error)) {
      return {
        code: 'DomainError',
        message:
          'We encountered unexpected error, but our developers had been already notified about it',
        status: 500,
        detail: {},
        extensions: {},
      }
    }

    return error
  }

  get isAuthenticateError() {
    const {response, error} = this
    if (
      response &&
      response.data?.errors &&
      response.headers['graphql-client']
    ) {
      const authenticationError = response.data?.errors.find(
        ({message}: Error) => message === 'authentication required',
      )

      return Boolean(authenticationError)
    }

    if (error && error.response?.status === 401) {
      return true
    }

    return false
  }
}

export default ErrorsService
