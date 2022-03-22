import { SHOW, HIDE, KEYBOARD_IS_SHOW, KEYBOARD_IS_HIDE, LOADING_SHOW, LOADING_HIDE } from './actions';

const initialState = {
  display: false,
  keyboard: false,
  loading: true,
};

const reducer = (state = initialState, action) => {
  const { type, payload } = action;

  switch (type) {
    case SHOW:
    case HIDE:
      return { ...state, display: payload };
    case KEYBOARD_IS_SHOW:
    case KEYBOARD_IS_HIDE:
      return { ...state, keyboard: payload };
    case LOADING_SHOW:
    case LOADING_HIDE:
      return { ...state, loading: payload };
    default:
      return state;
  }
};

export default reducer;
