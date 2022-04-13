import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import { persistStore, persistReducer } from 'redux-persist';

import navbar from './navbar/reducer';
import user, { persistConfig as userPersistConfig } from './user/reducer';

const reducers = combineReducers({
  navbar,
  user: persistReducer(userPersistConfig, user),
});

export const store = createStore(reducers, applyMiddleware(thunk));
export const persistor = persistStore(store);
