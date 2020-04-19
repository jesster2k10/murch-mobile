import {AxiosResponse, AxiosError} from 'axios'

/**
 * A service class for handling API errors
 */
class ErrorsService {
  constructor(
    protected readonly response?: AxiosResponse | null,
    protected readonly error?: AxiosError,
  ) {}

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
