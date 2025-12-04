import { useDispatch, useSelector } from 'react-redux';
import {
  asyncDecrement,
  asyncIncrement,
  syncDecrement,
  syncIncrement,
} from './state';
import type { AppDispatch, RootState } from './store';

export default function Counter() {
  const { syncCounter, asyncCounter, isAsyncLoading } = useSelector(
    (state: RootState) => state.counter
  );
  const dispatch: AppDispatch = useDispatch();

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Counter App</h1>

      <div>
        <h2>Synchronous Counter: {syncCounter}</h2>
        <button onClick={() => dispatch(syncIncrement())}>Increment</button>
        <button onClick={() => dispatch(syncDecrement())}>Decrement</button>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h2>Asynchronous Counter: {asyncCounter}</h2>
        <button
          onClick={() => dispatch(asyncIncrement())}
          disabled={isAsyncLoading}
        >
          Increment Async
        </button>
        <button
          onClick={() => dispatch(asyncDecrement())}
          disabled={isAsyncLoading}
        >
          Decrement Async
        </button>
      </div>
    </div>
  );
}