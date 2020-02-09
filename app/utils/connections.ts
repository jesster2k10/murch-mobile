import isEmpty from 'lodash/isEmpty'

interface Edge<T> {
  node: T
}

interface Connection<T> {
  nodes: T[]
  edges: Edge<T>[]
}

export const nodesFromConnection = <T>(
  data?: readonly T[] | null,
  connection?: Connection<T> | null,
) => {
  let connectionData

  if (connection) {
    const {edges, nodes} = connection
    if (edges) {
      connectionData = edges.map(i => i.node)
    } else {
      connectionData = nodes
    }
  }

  const nodes = isEmpty(data) ? connectionData : data
  return nodes || []
}
