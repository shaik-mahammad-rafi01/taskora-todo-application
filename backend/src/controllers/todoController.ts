import { request, Request , Response } from "express";
import { TodoService } from "../services/todoServices";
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

