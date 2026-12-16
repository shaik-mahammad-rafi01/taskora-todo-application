import type { todoItem } from "../types/todo";

type TodosResponse = todoItem[] | { allTodos?: todoItem[] };

export const getAllTodos = async (): Promise<todoItem[]> => {
  const response = await fetch("/todos");

  if (!response.ok) {
    throw new Error("Fetching todos failed");
  }

  const data = (await response.json()) as TodosResponse;
  return Array.isArray(data) ? data : data.allTodos ?? [];
};
