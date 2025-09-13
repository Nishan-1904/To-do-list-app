import React, { useState, useRef } from 'react';

const AddTodo = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      setIsAnimating(true);
      onAdd(text);
      setText('');
      
      // Reset animation state after animation completes
      setTimeout(() => {
        setIsAnimating(false);
      }, 500);
      
      // Focus the input after adding
      inputRef.current.focus();
    }
  };

  return (
    <form className={`add-todo-form ${isAnimating ? 'animate-add' : ''}`} onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
        className="add-todo-input"
        ref={inputRef}
      />
      <button type="submit" className="btn add-btn">
        Add
      </button>
    </form>
  );
};

export default AddTodo;