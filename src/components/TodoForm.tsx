import React, { useState } from 'react'

type TodoFormProps = {
  onAdd: (title: string, description: string) => void;
};

const TodoForm :React.FC<TodoFormProps>=({onAdd}) => {

  const [title,setTitle]=useState("");
  const [description,setDescription]=useState("");

  const handleSubmit=(e:React.FormEvent)=>{
    e.preventDefault();
    onAdd(title,description)
    setTitle("");
    setDescription("");
  }


  return (
    <form className='mb-6 space-y-3' onSubmit={handleSubmit} >
      <input type="text" 
        value={title}
        placeholder='Todo title...'
        className='w-full p-2 border rounded dark:bg-zinc-400 dark:border-gray-600'
        onChange={(e)=>setTitle(e.target.value)}
        required
      />
      <input
        className='w-full p-2 border rounded dark:bg-zinc-400 dark:border-gray-600'
         value={description}
        onChange={(e)=>setDescription(e.target.value)}
        placeholder="Todo description..."
      />
      <div className='flex items-center justify-center'><button type='submit' className=' w-full text-l font-bold bg-blue-600 cursor-pointer px-4 py-2 rounded  hover:bg-blue-700'>Add Todo</button></div>
    </form>
  )
}

export default TodoForm
