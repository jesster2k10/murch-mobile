import {
  RelayNetworkLayer,
  urlMiddleware,
  loggerMiddleware,
  errorMiddleware,
  perfMiddleware,
  retryMiddleware,
  cacheMiddleware,
  progressMiddleware,
  uploadMiddleware,
} from 'react-relay-network-modern'

const devMiddleware = __DEV__
  ? [loggerMiddleware(), perfMiddleware(), errorMiddleware()]
  : []

const network = new RelayNetworkLayer(
  [
    cacheMiddleware({
      size: 100,
      ttl: 60 * 15 * 1000,
    }),
    urlMiddleware({
      url: 'http://localhost:3000/graphql',
    }),
    retryMiddleware({
      fetchTimeout: 15000,
      retryDelays: attempt => 2 ** (attempt + 4) * 100,
      statusCodes: [500, 503, 504],
    }),
    uploadMiddleware(),
    progressMiddleware(),
  ].concat(devMiddleware),
)

export default network
