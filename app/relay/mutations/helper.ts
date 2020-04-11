import {commitMutation} from 'react-relay-offline'
import {useState, useCallback} from 'react'
import {MutationConfig, MutationParameters} from 'relay-runtime'
import environment from '../environment'

export function mutate<T = any>(
  config: Omit<MutationConfig<MutationParameters>, 'onCompleted' | 'onError'>,
) {
  return new Promise<T>((resolve, reject) => {
    return commitMutation(environment as any, {
      ...config,
      onCompleted: (response, errors) => {
        if (!response && errors) reject(errors)
        resolve(response as T)
      },
      onError: error => {
        reject(error)
      },
    })
  })
}

export function useMutationCommit<V = {}, R = {}>(
  commitFn: (variables: V) => Promise<any>,
): [(vars: V) => void, {loading: boolean; error?: any; response?: R | null}] {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState()
  const [response, setResponse] = useState<R>()
  const commit = useCallback(
    async (variables: V) => {
      setLoading(true)

      try {
        const data = await commitFn(variables)
        if (data) {
          setResponse(data)
        }
      } catch (err) {
        setError(err)
      } finally {
        setLoading(false)
      }
    },
    [commitFn],
  )

  return [commit, {loading, error, response}]
}
