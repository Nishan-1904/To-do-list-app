import React from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onDelete, onToggleComplete, onEdit, animateList }) => {
  if (todos.length === 0) {
    return <div className="empty-list">No tasks found in this view.</div>;
  }

  return (
    <div className={`todo-list ${animateList ? 'animate' : ''}`}>
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          style={{ animationDelay: `${index * 0.08}s` }}
        />
      ))}
    </div>
  );
};

export default TodoList;