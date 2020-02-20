import {commitMutation} from 'react-relay'
import {MutationConfig, MutationParameters} from 'relay-runtime'
import {environment} from './relay'

export function mutate(
  config: Omit<MutationConfig<MutationParameters>, 'onCompleted' | 'onError'>,
) {
  return new Promise((resolve, reject) => {
    return commitMutation(environment, {
      ...config,
      onCompleted: resolve,
      onError: reject,
    })
  }).catch(() => {})
}
