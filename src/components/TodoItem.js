import React, { useState } from 'react';

const TodoItem = ({ todo, onDelete, onToggleComplete, onEdit, style }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(todo.text);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleEdit = () => {
    if (isEditing) {
      onEdit(todo.id, editedText);
    }
    setIsEditing(!isEditing);
  };

  const handleDelete = () => {
    setIsDeleting(true);
    // Add a small delay before actually removing the item
    setTimeout(() => {
      onDelete(todo.id);
    }, 300); // Match this with the CSS animation duration
  };

  return (
    <div 
      className={`todo-item ${todo.completed ? 'completed' : ''} ${isDeleting ? 'deleting' : ''}`}
      style={style}
    >
      {isEditing ? (
        <input
          type="text"
          value={editedText}
          onChange={(e) => setEditedText(e.target.value)}
          className="edit-input"
          autoFocus
        />
      ) : (
        <div 
          className="todo-text" 
          onClick={() => onToggleComplete(todo.id)}
        >
          <span className="check-mark"></span>
          {todo.text}
        </div>
      )}
      <div className="todo-actions">
        <button onClick={handleEdit} className="btn edit-btn">
          {isEditing ? 'Save' : 'Edit'}
        </button>
        <button onClick={handleDelete} className="btn delete-btn">
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoItem;