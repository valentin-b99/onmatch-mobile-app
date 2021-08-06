import { counterSlice } from './counterSlice';

const { actions } = counterSlice;

export const increaseCounter = () => dispatch => dispatch(actions.counterIncreased());

export const decreaseCounter = () => dispatch => dispatch(actions.counterDecreased());

export const multtenCounter = () => dispatch => dispatch(actions.counterMultTen());