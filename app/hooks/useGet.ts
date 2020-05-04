import {useState, useEffect, useCallback} from 'react'
import api from 'services/api'
import {AxiosRequestConfig, AxiosResponse} from 'axios'

interface RetryConfig {
  params?: Record<string, any>
  config?: AxiosRequestConfig
}

type Response<T> = Record<string, T>

interface UseGet<T> {
  loading: boolean
  error?: string
  retry: (config?: RetryConfig) => void
  data?: Response<T>
  response?: AxiosResponse
  execute: (config?: RetryConfig) => void
}

export default function useGet<T>(
  resource: string,
  {params, config, fetchOnMount = true}: Record<string, any> = {},
  dependencies: any[] = [],
): UseGet<T> {
  const [data, setData] = useState<Response<T> | undefined>()
  const [response, setResponse] = useState<AxiosResponse>()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(undefined)

  const fetchData = useCallback(
    async (configuration: RetryConfig = {}) => {
      setLoading(true)
      try {
        const resp = await api.get(resource, {
          ...config,
          params,
          ...configuration,
        })
        setData(resp.data)
        setResponse(response)
        setLoading(false)
      } catch (fetchError) {
        setError(fetchError)
        setLoading(false)
      } finally {
        setLoading(false)
      }
    },
    [params, config, resource],
  )

  const retry = useCallback(
    (retryConfig?: RetryConfig) => {
      fetchData(retryConfig)
    },
    [fetchData, ...dependencies],
  )

  useEffect(() => {
    if (fetchOnMount) {
      fetchData()
    }
  }, [fetchData, fetchOnMount, ...dependencies])

  return {data, response, loading, error, retry, execute: fetchData}
}
