import type { todoItem } from "../types/todo";

export const deleteTodo = async (id: number): Promise<todoItem> => {
  const response = await fetch(`/todos/delete/${id}`, {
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
