import React from 'react'
import type { Todo } from '../types/todo';

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

const TodoList:React.FC<TodoListProps> = ({todos,onDelete,onToggle}) => {
  if (todos.length === 0) {
    return (
      <p className="text-center text-gray-500 dark:text-gray-400 mt-6">
        No todos yet 🚀 Add your first one above!
      </p>
    );
  }
  return (
    <ul className='space-y-4 bg-zinc-700 p-5 rounded-md'>
      {todos.map((todo)=>(
        <li key={todo.id} className={`p-4 bg-zinc-800 rounded shadow-md transition 
           
          `}>
          <h3 className="text-xl font-semibold">{todo.title}</h3>
          <p className="text-sm opacity-80">{todo.description}</p>
          <div className="mt-3 space-x-2">
            <button
            className={`px-3 py-1 rounded
                 ${todo.completed ? "bg-green-500" : "bg-red-500"}`}
            onClick={()=>onToggle(todo.id)} >{todo.completed ? "Undo" : "Complete"}</button>
            <button className='px-3 py-1 rounded bg-red-500 text-white hover:bg-red-700' 
            onClick={()=>onDelete(todo.id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default TodoList
