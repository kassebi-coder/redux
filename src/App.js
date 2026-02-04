import ReduxProvider from './components/providers/ReduxProvider';
import AddTask from './components/todo/AddTask';
import ListTask from './components/todo/ListTask';
import './App.css';

export default function App() {
  return (
    <ReduxProvider>
      <main className="main">
        <div className="container">
          <header className="header">
            <h1 className="title">Todo App</h1>
            <p className="subtitle">Stay organized and get things done</p>
          </header>
          <div className="todo-wrapper">
            <AddTask />
            <ListTask />
          </div>
        </div>
      </main>
    </ReduxProvider>
  );
}
