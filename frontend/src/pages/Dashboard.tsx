import { useEffect, useState } from "react";
import Header from "../components/Header/Header";
import TodoCard from "../components/TodoCard/TodoCard";
import Welcome from "../components/Welcome/Welcome";
import "./Dashboard.css";
import { getAllTodos } from "../services/GetTodos";
import type { todoItem } from "../types/todo";
import AddTodoModal from "../components/Model/AddTodoModel";

const Dashboard = () => {
  const [todos, setTodos] = useState<todoItem[]>([]);
  const [isModelOpen, setIsModelOpen] = useState(false);

  const handleAddTodo = (newTodo: { title: string; isCompleted: boolean }) => {
    const todo: todoItem = {
      id: Date.now(),
      ...newTodo,
    };

    setTodos((previousTodos) => [...previousTodos, todo]);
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
          <button className="add-btn" onClick={() => setIsModelOpen(true)}>
            + Add Todo
          </button>
        </div>
        {isModelOpen && (
          <AddTodoModal
            onClose={() => {
              setIsModelOpen(false);
            }}
            onAdd={handleAddTodo}
          />
        )}

        <div className="todos-list">
          {todos.map((todo) => (
            <TodoCard key={todo.id} todo={todo} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
