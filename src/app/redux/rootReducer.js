/* eslint-disable import/prefer-default-export */
import { combineReducers } from 'redux';

import { counterSlice } from '../containers/Counter/_redux/counterSlice';

export const rootReducer = combineReducers({
  counter: counterSlice.reducer,
});
