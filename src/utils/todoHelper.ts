import type { Todo } from "../types/todo";

export const addTodo=(todos:Todo[],title:string,description:string):Todo[]=>{
    if(!title.trim())return todos;
    const newTodo={
        id:Math.floor(Math.random() * 1000000),
        title,
        description,
        completed:false
    }

    return [...todos,newTodo]
}

export const toggleTodo=(todos:Todo[],id:number):Todo[]=>{
    return todos.map((todo)=>
        todo.id===id?{...todo,completed:!todo.completed}:todo
    )
}

export const deleteTodo=(todos:Todo[],id:number):Todo[]=>{
    return todos.filter((todo)=>todo.id!==id);
}