import React from 'react'
import {List, ListProps} from 'components/lists/List'
import {OperationType} from 'relay-runtime'
import {Query, QueryProps} from './Query'

interface Connection<T> {
  edges?: {
    cursor: string
    node: T
  }[]
  nodes?: T[]
}

type QueryListProps<D, T extends OperationType> = Omit<
  ListProps<D>,
  'fetchMore' | 'retry' | 'loading' | 'connection' | 'data'
> & {
  responseTransformer: (
    response: T['response'],
  ) => Connection<D> | undefined | null
} & Pick<QueryProps<T>, 'query' | 'variables'>

export function QueryList<D, T extends OperationType>({
  responseTransformer,
  query,
  variables,
  ...props
}: QueryListProps<D, T>) {
  return (
    <Query query={query} variables={variables}>
      {({error, props: response, retry}) => {
        const loading = !error && !response
        const connection = responseTransformer(response)
        return (
          <List
            {...props}
            retry={retry}
            loading={loading}
            connection={connection}
          />
        )
      }}
    </Query>
  )
}

/**
 * <QueryList<Listing, FeedList_viewer>
 *    responseTransformer={response => response.viewer.feed}
 *    query={FETCH_FEED}
 * renderITem={}
 * >
 */
