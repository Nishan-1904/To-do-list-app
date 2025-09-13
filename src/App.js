import React, { useState, useEffect } from 'react';
import './App.css';
import TodoList from './components/TodoList';
import AddTodo from './components/AddTodo';
import TaskFilter from './components/TaskFilter';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [animateList, setAnimateList] = useState(false);

  // Load todos from localStorage on initial render
  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem('todos')) || [];
    setTodos(storedTodos);
    // Initial animation
    setTimeout(() => {
      setAnimateList(true);
    }, 100);
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Filter todos based on current filter
  const filteredTodos = todos.filter(todo => {
    if (filter === 'all') return true;
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  // Add a new todo
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  // Delete a todo
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Toggle todo completion status
  const toggleComplete = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Edit a todo
  const editTodo = (id, newText) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  // Get task counts
  const activeTasks = todos.filter(todo => !todo.completed).length;
  const completedTasks = todos.filter(todo => todo.completed).length;

  return (
    <div className="app">
      <div className={`todo-container ${animateList ? 'fade-in' : ''}`}>
        <h1>Todo List</h1>
        <AddTodo onAdd={addTodo} />
        
        <div className="task-stats">
          <div className="stat-item">
            <span className="stat-value">{activeTasks}</span>
            <span className="stat-label">remaining</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{completedTasks}</span>
            <span className="stat-label">completed</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{todos.length}</span>
            <span className="stat-label">total</span>
          </div>
        </div>
        
        <TaskFilter 
          activeFilter={filter} 
          onFilterChange={setFilter} 
        />
        
        <TodoList
          todos={filteredTodos}
          onDelete={deleteTodo}
          onToggleComplete={toggleComplete}
          onEdit={editTodo}
          animateList={animateList}
        />
      </div>
    </div>
  );
}

export default App;