import { Router } from "express";
import { createTodo } from "../controllers/todoController";

export const todoRouter = Router();

todoRouter.post("/",createTodo);