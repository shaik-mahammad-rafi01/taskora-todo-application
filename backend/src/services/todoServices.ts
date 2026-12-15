import Todo from "../models/todoModel";
import { todoItem } from "../types/todo";

 export  const TodoService = async (tododata :todoItem )=>{

    const newTodo = await Todo.create({
        title : tododata.title,
        isCompleted : tododata.isCompleted

    })
    return newTodo;
}

export const getAllTodos  = async()=>{
    const todos= await Todo.findAll();
    return todos;
}

export const todoUpdateService= async (id:number , todoData : {title? : string , isComppleted? : boolean}) =>{
   
        const existingTodo = await Todo.findByPk(id);
        if(!existingTodo){
            return null;
        }
        await existingTodo.update(todoData);
        return existingTodo
   
}

export const deleteTodoService = async(id:number)=>{
    const todo = await Todo.findByPk(id);

    if(!todo){
        return "Todo is not found"
    }

     await todo.destroy();
     return todo;
}