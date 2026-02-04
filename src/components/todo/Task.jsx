'use client';

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask, deleteTask } from '../../store/actions/taskActions';
import './Task.css';

export default function Task({ task }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editDescription, setEditDescription] = useState(task.description);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(toggleTask(task.id));
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditDescription(task.description);
  };

  const handleSave = () => {
    if (editDescription.trim()) {
      dispatch(editTask(task.id, editDescription.trim()));
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditDescription(task.description);
  };

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className={`task ${task.isDone ? 'task-done' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.isDone}
          onChange={handleToggle}
        />
        {isEditing ? (
          <input
            type="text"
            className="task-edit-input"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <span className={`task-description ${task.isDone ? 'task-description-done' : ''}`}>
            {task.description}
          </span>
        )}
      </div>
      <div className="task-actions">
        {isEditing ? (
          <>
            <button className="task-button task-button-save" onClick={handleSave}>
              Save
            </button>
            <button className="task-button task-button-cancel" onClick={handleCancel}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <button className="task-button task-button-edit" onClick={handleEdit}>
              Edit
            </button>
            <button className="task-button task-button-delete" onClick={handleDelete}>
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}
