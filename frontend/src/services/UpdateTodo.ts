import type { todoItem } from "../types/todo";

type UpdateTodoResponse = { todo?: todoItem; message?: string } | todoItem;

export const updateTodo = async (
  id: number,
  payload: { title?: string; isCompleted?: boolean }
): Promise<todoItem> => {
  const response = await fetch(`/todos/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Failed to update todo");
  }

  const data = (await response.json()) as UpdateTodoResponse;
  if (typeof data === "object" && data && "todo" in data && data.todo) {
    return data.todo;
  }
  return data as todoItem;
};
