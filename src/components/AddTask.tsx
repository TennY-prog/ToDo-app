
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/action';
import { useState, type FormEvent, type ChangeEvent } from 'react';
import type { AppDispatch } from '../redux/store';

const AddTask: React.FC = () => {
  const [description, setDescription] = useState<string>('');
  const dispatch = useDispatch<AppDispatch>();

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (description.trim()) {
      dispatch(addTask(description) as any);
      setDescription('');
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setDescription(e.target.value);
  };

  return (
    <form onSubmit={handleSubmit} className="add-task-form">
      <input
        type="text"
        value={description}
        onChange={handleChange}
        placeholder="Add a new task..."
        className="task-input"
      />
      <button type="submit" className="add-button">
        Add Task
      </button>
    </form>
  );
};

export default AddTask;