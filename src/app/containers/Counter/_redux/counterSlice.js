/* eslint-disable import/prefer-default-export */

/* TODO Fix redux & remove these both eslint disable */
/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-vars */

import { createSlice } from '@reduxjs/toolkit';

const initialCounterState = {
  counter: 0,
};

export const counterSlice = createSlice({
  name: 'counter',
  initialState: initialCounterState,
  reducers: {
    counterIncreased: (state, action) => {
    //   const { counter } = action.payload;
      state.counter += 1;
    },
    counterDecreased: (state, action) => {
    //   const { counter } = action.payload;
      state.counter -= 1;
    },
    counterMultTen: (state, action) => {
    //   const { counter } = action.payload;
      state.counter *= 10;
    },
  },
});
