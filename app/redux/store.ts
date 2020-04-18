import {configureStore} from '@reduxjs/toolkit'
import logger from 'redux-logger'
import storage from '@react-native-community/async-storage'
import {persistReducer, persistStore, Persistor} from 'redux-persist'
import createSagaMiddleware from 'redux-saga'
import reducers from './reducers'
import rootSaga from './sagas/root'

const persistConfig = {
  key: 'root',
  storage,
  blacklist: ['categories', 'pickers'],
}

const sagaMiddleware = createSagaMiddleware()
const middleware = __DEV__ ? [sagaMiddleware, logger] : [sagaMiddleware]

const store = configureStore({
  reducer: persistReducer(persistConfig, reducers),
  middleware,
})

const persistor = persistStore(store)
sagaMiddleware.run(rootSaga)

export const getPersistor = () => persistor
export const flushPersistor = (i: Persistor) => i.flush()

export default store
export {persistor}
