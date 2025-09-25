import type { Todo } from "../types/todo";

// Save todos
export const saveTodos = (todos: Todo[]): void => {
  try {
    localStorage.setItem("todos", JSON.stringify(todos));
  } catch (err) {
    console.error("Failed to save todos:", err);
  }
};

// Load todos
export const loadTodos = (): Todo[] => {
  try {
    const data = localStorage.getItem("todos");
    return data ? (JSON.parse(data) as Todo[]) : [];
  } catch (err) {
    console.error("Failed to load todos:", err);
    return [];
  }
};
