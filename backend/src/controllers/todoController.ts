import { request, Request , Response } from "express";
import { getAllTodos, TodoService } from "../services/todoServices";
export const createTodo = async(request : Request , response : Response) =>{

    try{
        const {title , isCompleted} = request.body;

        if(!title || typeof title !== "string"){
            return response.status(400).json({message : "Title is required!"})
        }
        if(isCompleted === undefined || typeof isCompleted !== "boolean"){
            return response.status(400).json({message : " The todo title status is not privided!"})
        }

        const todoData = {
            title : title.trim(),
            isCompleted: isCompleted ?? false
        }

        const newTodo = await TodoService(todoData);

        return response.status(201).json({Message : "Todo is created", newTodo})
    }
    catch(error :any){
        return response.status(500).json({message : error.message})
    }
}

export const getTodos = async (request: Request, response: Response)=>{
    try{
        const allTodos = await getAllTodos();
        return response.status(200).json({message : "Successfully retrives todos" , allTodos})
    }
    catch(error){
        return response.status(500).json(error)
    }
}