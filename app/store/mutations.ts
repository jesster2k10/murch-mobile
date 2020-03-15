import {commitMutation} from 'react-relay'
import {useState, useCallback} from 'react'
import {MutationConfig, MutationParameters} from 'relay-runtime'
import {environment} from './relay'

export function mutate<T = any>(
  config: Omit<MutationConfig<MutationParameters>, 'onCompleted' | 'onError'>,
) {
  return new Promise<T>((resolve, reject) => {
    return commitMutation(environment, {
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

export function useMutationCommit<V>(
  commitFn: (variables: V) => Promise<any>,
): [(vars: V) => void, {loading: boolean; error?: any}] {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState()
  const commit = useCallback(
    async (variables: V) => {
      setLoading(true)

      try {
        await commitFn(variables)
      } catch (err) {
        setError(err)
      } finally {
        setLoading(false)
      }
    },
    [commitFn],
  )

  return [commit, {loading, error}]
}
