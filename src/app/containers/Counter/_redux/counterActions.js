import { counterSlice } from "./counterSlice";

const { actions } = counterSlice;

export const increaseCounter = () => (dispatch) => {
  return dispatch(actions.counterIncreased());
};

export const decreaseCounter = () => (dispatch) => {
  return dispatch(actions.counterDecreased());
};

export const multtenCounter = () => (dispatch) => {
  return dispatch(actions.counterMultTen());
};