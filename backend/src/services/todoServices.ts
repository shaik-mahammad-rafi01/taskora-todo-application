import Todo from "../models/todoModel";
import { todoItem } from "../types/todo";

 export  const TodoService = async (tododata :todoItem )=>{

    const newTodo = await Todo.create({
        title : tododata.title,
        isCompleted : tododata.isCompleted

    })
    return newTodo;
}