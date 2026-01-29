import { createStore } from 'redux';
import type { Store } from 'redux';
import taskReducer from './reducer';
import type { TaskState } from '../types/taskTypes';

const store: Store<TaskState> = createStore(taskReducer);

export default store;

// For TypeScript usage with useSelector
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;