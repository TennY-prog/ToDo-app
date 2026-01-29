import React, { useState, type KeyboardEvent } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask, deleteTask } from '../redux/action';
import type { Task as TaskType } from '../types/taskTypes';
import type { AppDispatch } from '../redux/store';

interface TaskProps {
  task: TaskType;
}

const Task: React.FC<TaskProps> = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editDescription, setEditDescription] = useState(task.description);
  const dispatch = useDispatch<AppDispatch>();

  const handleEdit = () => {
    if (isEditing && editDescription.trim()) {
      dispatch(editTask(task.id, editDescription) as any);
    }
    setIsEditing(!isEditing);
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleEdit();
    }
  };

  return (
    <div className={`task-item ${task.isDone ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id) as any)}
        className="task-checkbox"
      />

      {isEditing ? (
        <input
          type="text"
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          onKeyPress={handleKeyPress}
          onBlur={handleEdit}
          className="edit-input"
          autoFocus
        />
      ) : (
        <span className="task-description">{task.description}</span>
      )}

      <div className="task-actions">
        <button onClick={handleEdit} className="edit-button">
          {isEditing ? 'Save' : 'Edit'}
        </button>
        <button
          onClick={() => dispatch(deleteTask(task.id) as any)}
          className="delete-button"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default Task;