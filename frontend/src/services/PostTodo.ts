import type { todoItem } from "../types/todo";

type CreateTodoResponse = { Message?: string; newTodo?: todoItem; todo?: todoItem } | todoItem;

export const createTodo = async (todo: Omit<todoItem, "id"> & { id?: number }) => {
  const response = await fetch("/todos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(todo),
  });

  if (!response.ok) {
    throw new Error("Failed to create Todo");
  }

  const data = (await response.json()) as CreateTodoResponse;
  if ("newTodo" in data && data.newTodo) return data.newTodo;
  if ("todo" in data && data.todo) return data.todo;
  return data as todoItem;
};