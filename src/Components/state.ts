import { createSlice } from '@reduxjs/toolkit';

interface CounterState {
  syncCounter: number;
  asyncCounter: number;
  isAsyncLoading: boolean;
}

const initialState: CounterState = {
  syncCounter: 0,
  asyncCounter: 0,
  isAsyncLoading: false,
};

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    syncIncrement: (state) => {
      state.syncCounter += 1;
    },
    syncDecrement: (state) => {
      state.syncCounter -= 1;
    },
    asyncIncrementStart: (state) => {
      state.isAsyncLoading = true;
    },
    asyncIncrementSuccess: (state) => {
      state.asyncCounter += 1;
      state.isAsyncLoading = false;
    },
    asyncDecrementStart: (state) => {
      state.isAsyncLoading = true;
    },
    asyncDecrementSuccess: (state) => {
      state.asyncCounter -= 1;
      state.isAsyncLoading = false;
    },
  },
});

export const {
  syncIncrement,
  syncDecrement,
  asyncIncrementStart,
  asyncIncrementSuccess,
  asyncDecrementStart,
  asyncDecrementSuccess,
} = counterSlice.actions;

export const asyncIncrement = () => (dispatch: any) => {
  dispatch(asyncIncrementStart());
  setTimeout(() => {
    dispatch(asyncIncrementSuccess());
  }, 2000); // 2-second delay
};

export const asyncDecrement = () => (dispatch: any) => {
  dispatch(asyncDecrementStart());
  setTimeout(() => {
    dispatch(asyncDecrementSuccess());
  }, 2000); // 2-second delay
};

export default counterSlice.reducer;