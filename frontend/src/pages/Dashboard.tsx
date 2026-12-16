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

  const handleToggleTodo = async (todo: todoItem) => {
    try {
      const updated = await updateTodo(todo.id, { isCompleted: !todo.isCompleted });
      setTodos((previousTodos) =>
        previousTodos.map((item) => (item.id === todo.id ? updated : item))
      );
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

  const completedCount = todos.filter((todo) => todo.isCompleted).length;
  const pendingCount = todos.length - completedCount;

  return (
    <div className="dashboard">
      <Header />
      <Welcome />
      <section className="todos-section">
        <div className="titles">
          <div className="titles-left">
            <h2 className="todos-heading">My Tasks</h2>
            <div className="task-stats">
              <span className="stat-chip stat-total">
                <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
                {todos.length} Total
              </span>
              <span className="stat-chip stat-pending">
                <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 3" />
                </svg>
                {pendingCount} Pending
              </span>
              <span className="stat-chip stat-done">
                <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                {completedCount} Done
              </span>
            </div>
          </div>
          <button className="add-btn" onClick={() => setIsAddOpen(true)}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
            Add Todo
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

        {todos.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-1" />
                <path d="M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2" />
                <path d="M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2" />
                <circle cx="17" cy="17" r="3" />
                <path d="m21 21-1.5-1.5" />
              </svg>
            </div>
            <p className="empty-title">No tasks yet</p>
            <p className="empty-text">Add your first todo to get started.</p>
          </div>
        ) : (
          <div className="todos-list">
            {todos.map((todo) => (
              <TodoCard
                key={todo.id}
                todo={todo}
                onDelete={handleDeleteTodo}
                onEdit={setEditingTodo}
                onToggle={handleToggleTodo}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
