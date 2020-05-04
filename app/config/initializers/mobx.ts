import {spy} from 'mobx'
import Logger from 'services/logger'
import 'mobx-react/batchingForReactNative'

spy((event) => {
  const logger = new Logger()
  return logger.log(event)
})
