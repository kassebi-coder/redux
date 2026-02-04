'use client';

import { useSelector, useDispatch } from 'react-redux';
import { setFilter } from '../../store/actions/taskActions';
import Task from './Task';
import './ListTask.css';

export default function ListTask() {
  const { tasks, filter } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'done') return task.isDone;
    if (filter === 'notDone') return !task.isDone;
    return true;
  });

  const handleFilterChange = (newFilter) => {
    dispatch(setFilter(newFilter));
  };

  return (
    <div className="list-task">
      <div className="filter-buttons">
        <button
          className={`filter-button ${filter === 'all' ? 'filter-button-active' : ''}`}
          onClick={() => handleFilterChange('all')}
        >
          All ({tasks.length})
        </button>
        <button
          className={`filter-button ${filter === 'notDone' ? 'filter-button-active' : ''}`}
          onClick={() => handleFilterChange('notDone')}
        >
          Active ({tasks.filter((t) => !t.isDone).length})
        </button>
        <button
          className={`filter-button ${filter === 'done' ? 'filter-button-active' : ''}`}
          onClick={() => handleFilterChange('done')}
        >
          Completed ({tasks.filter((t) => t.isDone).length})
        </button>
      </div>

      <div className="tasks-list">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            {filter === 'all'
              ? 'No tasks yet. Add one above!'
              : filter === 'done'
                ? 'No completed tasks yet.'
                : 'No active tasks. Great job!'}
          </div>
        ) : (
          filteredTasks.map((task) => <Task key={task.id} task={task} />)
        )}
      </div>
    </div>
  );
}
