export interface Task {
  id: number;
  description: string;
  isDone: boolean;
}

export type FilterType = 'all' | 'done' | 'notDone';

export interface TaskState {
  tasks: Task[];
  filter: FilterType;
}

export interface RootState {
  tasks: TaskState;
}