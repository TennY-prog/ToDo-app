import { useSelector, useDispatch } from 'react-redux';
import TaskComponent from './Task';
import { filterTasks } from '../redux/action';
import type { RootState, AppDispatch } from '../redux/store';
import type { FilterType } from '../types/taskTypes';

const ListTask = () => {
  const tasks = useSelector((state: RootState) => state.tasks);
  const filter = useSelector((state: RootState) => state.filter);
  const dispatch = useDispatch<AppDispatch>();

  const filteredTasks = tasks.filter(task => {
    if (filter === 'done') return task.isDone;
    if (filter === 'notDone') return !task.isDone;
    return true;
  });

  const handleFilterChange = (newFilter: FilterType) => {
    dispatch(filterTasks(newFilter) as any);
  };

  return (
    <div className="list-task-container">
      <div className="filter-buttons">
        <button
          onClick={() => handleFilterChange('all')}
          className={filter === 'all' ? 'active' : ''}
        >
          All Tasks
        </button>
        <button
          onClick={() => handleFilterChange('done')}
          className={filter === 'done' ? 'active' : ''}
        >
          Done
        </button>
        <button
          onClick={() => handleFilterChange('notDone')}
          className={filter === 'notDone' ? 'active' : ''}
        >
          Not Done
        </button>
      </div>

      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="no-tasks">No tasks found</p>
        ) : (
          filteredTasks.map(task => (
            <TaskComponent key={task.id} task={task} />
          ))
        )}
      </div>

      <div className="task-stats">
        <p>Total: {tasks.length} | Done: {tasks.filter(t => t.isDone).length} | Not Done: {tasks.filter(t => !t.isDone).length}</p>
      </div>
    </div>
  );
};

export default ListTask;