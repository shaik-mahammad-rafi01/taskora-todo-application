import { useEffect, useState } from "react";
import Header from "../components/Header/Header";
import TodoCard from "../components/TodoCard/TodoCard";
import Welcome from "../components/Welcome/Welcome";
import "./Dashboard.css";
import { getAllTodos } from "../services/GetTodos";
import type { todoItem } from "../types/todo";

const Dashboard = () => {
  const [todos, setTodos] = useState<todoItem[]>([]);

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
          <button className="add-btn">+ Add Todo</button>
        </div>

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
