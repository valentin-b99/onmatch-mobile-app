import AsyncStorage from '@react-native-async-storage/async-storage';

import { SET_DATA, UPDATE_DATA, SET_TOKEN, RESET_TOKEN } from './actions';

export const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['token', 'data.email'],
};

const initialState = {
  token: undefined,
  data: {
    id: undefined,
    email: undefined,
    created_at: undefined,
    updated_at: undefined,
    confirmed: false,
    blocked: false,
    role: {
      id: undefined,
      name: undefined,
      description: undefined,
      type: undefined,
    },
  },
};

const reducer = (state = initialState, action) => {
  const { type, payload } = action;

  switch (type) {
    case SET_DATA:
      return { ...state, data: payload };
    case UPDATE_DATA:
      return { ...state, data: { ...state.data, ...payload } };
    case SET_TOKEN:
    case RESET_TOKEN:
      return { ...state, token: payload };
    default:
      return state;
  }
};

export default reducer;
