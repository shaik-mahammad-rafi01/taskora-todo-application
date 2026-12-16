import type { todoItem } from "../types/todo";
import { API_BASE_URL } from "./api";

type TodosResponse = todoItem[] | { allTodos?: todoItem[] };

export const getAllTodos = async (): Promise<todoItem[]> => {
  const response = await fetch(`${API_BASE_URL}/todos`);

  if (!response.ok) {
    throw new Error("Fetching todos failed");
  }

  const data = (await response.json()) as TodosResponse;
  return Array.isArray(data) ? data : data.allTodos ?? [];
};
