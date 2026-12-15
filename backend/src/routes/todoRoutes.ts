import { Router } from "express";
import { createTodo, getTodos, updateTodo } from "../controllers/todoController";

export const todoRouter = Router();

todoRouter.post("/",createTodo);
todoRouter.get("/todos",getTodos)
todoRouter.put("/update/:id" , updateTodo)