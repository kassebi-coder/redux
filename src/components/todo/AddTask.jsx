'use client';

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../../store/actions/taskActions';
import './AddTask.css';

export default function AddTask() {
  const [description, setDescription] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (description.trim()) {
      dispatch(addTask(description.trim()));
      setDescription('');
    }
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="add-task-input"
        placeholder="Add a new task..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit" className="add-task-button">
        Add Task
      </button>
    </form>
  );
}
