'use client';

import React, { useState, useEffect } from 'react';
import FlipMove from 'react-flip-move';
import TodoItem, { type  Todo } from './TodoItem';
import QuoteDisplay from './QuoteDisplay';

const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos));
      } catch (e) {
        console.error('Failed to parse todos', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos, isLoaded]);

  const capitalize = (text: string) => {
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: capitalize(inputValue.trim()),
      completed: false,
    };

    setTodos([newTodo, ...todos]);
    setInputValue('');
  };

  const handleDeleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleToggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleUpdateTodo = (id: string, newText: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: capitalize(newText) } : todo
      )
    );
  };

  if (!isLoaded) {
    return null; // Prevent hydration mismatch
  }

  return (
    <div className="w-full max-w-3xl mx-auto p-4">
      <QuoteDisplay />

      <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/10">
        <h1 className="text-3xl font-bold text-white mb-6 text-center tracking-tight">
          My Tasks
        </h1>

        <form onSubmit={handleAddTodo} className="mb-8 relative">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="What needs to be done?"
            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all text-lg"
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="absolute right-2 top-2 bottom-2 px-6 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Add
          </button>
        </form>

        <div className="space-y-2">
          <FlipMove enterAnimation="accordionVertical" leaveAnimation="accordionVertical">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onDelete={handleDeleteTodo}
                onToggle={handleToggleTodo}
                onUpdate={handleUpdateTodo}
              />
            ))}
          </FlipMove>
          
          {todos.length === 0 && (
            <div className="text-center py-12 text-white/30">
              <p className="text-lg">No tasks yet. Add one above!</p>
            </div>
          )}
        </div>
        
        <div className="mt-6 pt-6 border-t border-white/10 flex justify-between text-sm text-white/40">
          <span>{todos.filter(t => !t.completed).length} items left</span>
          <span>{todos.filter(t => t.completed).length} completed</span>
        </div>
      </div>
    </div>
  );
};

export default TodoApp;
