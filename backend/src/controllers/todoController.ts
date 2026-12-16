import { request, Request , Response } from "express";
import { deleteTodoService, getAllTodos, TodoService, todoUpdateService } from "../services/todoServices";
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

export const updateTodo = async(request : Request , response:Response)=>{
    try{
        const id = Number(request.params.id);
        const {title , isCompleted} = request.body;

        if(!Number.isInteger(id) || id <=0 ){
            return response.status(400).json({message : "Id is invalid"})
        }

        if(title===undefined || isCompleted === undefined){
            return response.status(400).json({Message : "Providde atleast one field to update"});
        }

        if(title !== undefined && (typeof title!== "string")){
            return response.status(400).json({Message : "Empty todo is not allowed"})
        }

        const todoData =  {
            ...(title !== undefined && {title :title.trim()}),
            ...(isCompleted!==undefined&& {isCompleted})
        }
        const newTodo = await todoUpdateService(id, todoData);
        if (!newTodo) {
            return response.status(404).json({ message: "Todo not found" });
        }
        return response.status(200).json({ message: "Updated todo successfully", todo: newTodo });
    }
    catch(error){
        return response.status(500).json({Message : error})
    }
}

    export const deleteTodo = async(request:Request, response:Response)=>{
        try {
            const id = Number(request.params.id);

            if(!Number.isInteger(id) || id <=0 ){
                return response.status(400).json({message : "Id is invalid"})
            }

            const deletedTodo = await deleteTodoService(id);

            if(!deletedTodo){
                return response.status(404).json({Message : "Todo is not found!"})
            }

            return response.status(200).json({Message : "Deleted Todo", data : deletedTodo});
        } catch (error) {
            return response.status(500).json({Message : error})
        }
    }