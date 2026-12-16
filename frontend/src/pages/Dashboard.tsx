import { useEffect, useState } from "react";
import Header from "../components/Header/Header";
import TodoCard from "../components/TodoCard/TodoCard";
import Welcome from "../components/Welcome/Welcome";
import "./Dashboard.css";
import { getAllTodos } from "../services/GetTodos";
import type { todoItem } from "../types/todo";
import AddTodoModal from "../components/Model/AddTodoModel";
import { createTodo } from "../services/PostTodo";
import { deleteTodo } from "../services/DeleteTodo";
import { updateTodo } from "../services/UpdateTodo";

const Dashboard = () => {
  const [todos, setTodos] = useState<todoItem[]>([]);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<todoItem | null>(null);

  const handleAddTodo = async (newTodo: { title: string; isCompleted: boolean }) => {
    try {
      const createdTodo = await createTodo(newTodo);
      setTodos((previousTodos) => [...previousTodos, createdTodo]);
      setIsAddOpen(false);
    } catch (error) {
      console.error("Error creating Todo:", error);
    }
  };

  const handleDeleteTodo = async (id: number) => {
    try {
      await deleteTodo(id);
      setTodos((previousTodos) => previousTodos.filter((todo) => todo.id !== id));
    } catch (error) {
      console.error("Error deleting Todo:", error);
    }
  };

  const handleUpdateTodo = async (payload: { title: string; isCompleted: boolean }) => {
    if (!editingTodo) return;
    try {
      const updated = await updateTodo(editingTodo.id, payload);
      setTodos((previousTodos) =>
        previousTodos.map((todo) => (todo.id === editingTodo.id ? updated : todo))
      );
      setEditingTodo(null);
    } catch (error) {
      console.error("Error updating Todo:", error);
    }
  };

  useEffect(() => {
    const loadTodos = async () => {
      try {
        const fetchedTodos = await getAllTodos();
        setTodos(fetchedTodos);
      } catch (error) {
        console.error("Failed to load todos", error);
      }
    };

    loadTodos();
  }, []);

  return (
    <div className="dashboard">
      <Header />
      <Welcome />
      <section className="todos-section">
        <div className="titles">
          <h2 className="todos-heading">My Tasks</h2>
          <button className="add-btn" onClick={() => setIsAddOpen(true)}>
            + Add Todo
          </button>
        </div>
        {isAddOpen && (
          <AddTodoModal
            onClose={() => setIsAddOpen(false)}
            onAdd={handleAddTodo}
          />
        )}
        {editingTodo && (
          <AddTodoModal
            titleText="Edit Todo"
            initialTitle={editingTodo.title}
            initialIsCompleted={editingTodo.isCompleted}
            onClose={() => setEditingTodo(null)}
            onAdd={handleUpdateTodo}
          />
        )}

        <div className="todos-list">
          {todos.map((todo) => (
            <TodoCard key={todo.id} todo={todo} onDelete={handleDeleteTodo} onEdit={setEditingTodo} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
