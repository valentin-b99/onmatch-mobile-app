import { createSlice } from "@reduxjs/toolkit";

const initialCounterState = {
  counter: 0,
};

export const counterSlice = createSlice({
  name: "counter",
  initialState: initialCounterState,
  reducers: {
    counterIncreased: (state, action) => {
    //   const { counter } = action.payload;
      state.counter = state.counter + 1;
    },
    counterDecreased: (state, action) => {
    //   const { counter } = action.payload;
      state.counter = state.counter - 1;
    },
    counterMultTen: (state, action) => {
    //   const { counter } = action.payload;
      state.counter = state.counter * 10;
    },
  },
});
