import { createStore, combineReducers } from 'redux';

import navbar from './navbar/reducer';

const reducers = combineReducers({
  navbar,
});

const configureStore = () => createStore(reducers);

export default configureStore;
