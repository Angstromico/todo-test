'use client';

import React, { forwardRef } from 'react';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

interface TodoItemProps {
  todo: Todo;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
  onUpdate: (id: string, newText: string) => void;
}

const TodoItem = forwardRef<HTMLDivElement, TodoItemProps>(
  ({ todo, onDelete, onToggle, onUpdate }, ref) => {
    const [isEditing, setIsEditing] = React.useState(false);
    const [editText, setEditText] = React.useState(todo.text);

    const handleUpdate = () => {
      if (editText.trim()) {
        onUpdate(todo.id, editText.trim());
        setIsEditing(false);
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') {
        handleUpdate();
      } else if (e.key === 'Escape') {
        setEditText(todo.text);
        setIsEditing(false);
      }
    };

    return (
      <div
        ref={ref}
        className={`
          group flex items-center justify-between p-4 mb-3 rounded-lg
          backdrop-blur-md border transition-all duration-300
          ${
            todo.completed
              ? 'bg-green-500/20 border-green-500/30'
              : 'bg-white/10 border-white/20 hover:bg-white/20'
          }
        `}
      >
        <div className="flex items-center flex-1 gap-3">
          <button
            onClick={() => onToggle(todo.id)}
            className={`
              w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
              ${
                todo.completed
                  ? 'bg-green-500 border-green-500'
                  : 'border-white/50 hover:border-white'
              }
            `}
            aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
          >
            {todo.completed && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-white"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </button>

          {isEditing ? (
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onBlur={handleUpdate}
              onKeyDown={handleKeyDown}
              autoFocus
              className="bg-transparent border-b border-white/50 text-white focus:outline-none focus:border-white w-full py-1"
            />
          ) : (
            <span
              onClick={() => setIsEditing(true)}
              className={`
                flex-1 cursor-pointer select-none text-lg transition-all
                ${
                  todo.completed
                    ? 'text-green-300 line-through decoration-green-300/50'
                    : 'text-white'
                }
              `}
            >
              {todo.text}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => setIsEditing(true)}
            className="p-2 text-white/50 hover:text-blue-300 transition-colors"
            aria-label="Edit todo"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="p-2 text-white/50 hover:text-red-400 transition-colors"
            aria-label="Delete todo"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    );
  }
);

TodoItem.displayName = 'TodoItem';

export default TodoItem;
