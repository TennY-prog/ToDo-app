import type { Task, FilterType } from '../types/taskTypes';

export const ADD_TASK = 'ADD_TASK';
export const TOGGLE_TASK = 'TOGGLE_TASK';
export const EDIT_TASK = 'EDIT_TASK';
export const DELETE_TASK = 'DELETE_TASK';
export const FILTER_TASKS = 'FILTER_TASKS';

interface AddTaskAction {
  type: typeof ADD_TASK;
  payload: Task;
}

interface ToggleTaskAction {
  type: typeof TOGGLE_TASK;
  payload: number; // task id
}

interface EditTaskAction {
  type: typeof EDIT_TASK;
  payload: {
    id: number;
    description: string;
  };
}

interface DeleteTaskAction {
  type: typeof DELETE_TASK;
  payload: number; // task id
}

interface FilterTasksAction {
  type: typeof FILTER_TASKS;
  payload: FilterType;
}

export type TaskActionTypes =
  | AddTaskAction
  | ToggleTaskAction
  | EditTaskAction
  | DeleteTaskAction
  | FilterTasksAction;

export const addTask = (description: string): AddTaskAction => ({
  type: ADD_TASK,
  payload: {
    id: Date.now(),
    description,
    isDone: false
  }
});

export const toggleTask = (id: number): ToggleTaskAction => ({
  type: TOGGLE_TASK,
  payload: id
});

export const editTask = (id: number, description: string): EditTaskAction => ({
  type: EDIT_TASK,
  payload: { id, description }
});

export const deleteTask = (id: number): DeleteTaskAction => ({
  type: DELETE_TASK,
  payload: id
});

export const filterTasks = (filter: FilterType): FilterTasksAction => ({
  type: FILTER_TASKS,
  payload: filter
});