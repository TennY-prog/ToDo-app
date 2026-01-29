import {
  ADD_TASK,
  TOGGLE_TASK,
  EDIT_TASK,
  DELETE_TASK,
  FILTER_TASKS,
} from './action';
import type { TaskActionTypes } from './action';
import type { TaskState } from '../types/taskTypes';

const initialState: TaskState = {
  tasks: [],
  filter: 'all'
};

const taskReducer = (state: TaskState = initialState, action: TaskActionTypes): TaskState => {
  switch (action.type) {
    case ADD_TASK:
      return {
        ...state,
        tasks: [...state.tasks, action.payload]
      };

    case TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? { ...task, isDone: !task.isDone }
            : task
        )
      };

    case EDIT_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id
            ? { ...task, description: action.payload.description }
            : task
        )
      };

    case DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload)
      };

    case FILTER_TASKS:
      return {
        ...state,
        filter: action.payload
      };

    default:
      return state;
  }
};

export default taskReducer;