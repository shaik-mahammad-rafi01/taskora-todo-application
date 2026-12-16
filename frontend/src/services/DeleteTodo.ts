import type { todoItem } from "../types/todo";
import { API_BASE_URL } from "./api";

export const deleteTodo = async (id: number): Promise<todoItem> => {
  const response = await fetch(`${API_BASE_URL}/todos/delete/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete todo");
  }

  const data = (await response.json()) as { data?: todoItem } | todoItem;
  if (typeof data === "object" && data && "data" in data && data.data) {
    return data.data;
  }
  return data as todoItem;
};
