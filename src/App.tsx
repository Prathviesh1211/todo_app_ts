import React, { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import type { Todo } from "./types/todo";
import { addTodo, deleteTodo, toggleTodo } from "./utils/todoHelper";
import { loadTodos, saveTodos } from "./utils/storage";

const App = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTodos(loadTodos());
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      saveTodos(todos);
    }
  }, [todos, isLoaded]);

  const handleAdd = (title: string, description: string) => {
    setTodos((prev) => addTodo(prev, title, description));
  };
  const handleToggle = (id: number) => {
    setTodos((prev) => toggleTodo(prev, id));
  };

  const handleDelete = (id: number) => {
    setTodos((prev) => deleteTodo(prev, id));
  };

  return (
    <div className="min-h-screen bg-zinc-900 text-gray-200 p-6 transition">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Todo App</h1>
        </div>

        <div>
          <TodoForm onAdd={handleAdd} />
          <div className=" rounded-md">
            <TodoList
              todos={todos}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
