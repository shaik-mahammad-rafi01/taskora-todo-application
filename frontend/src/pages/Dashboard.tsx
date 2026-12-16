import Header from "../components/Header/Header";
import TodoCard from "../components/TodoCard/TodoCard";
import Welcome from "../components/Welcome/Welcome";
import { todos } from "../data/data";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard">
      <Header />
      <Welcome />
      <section className="todos-section">
        <h2 className="todos-heading">My Tasks</h2>
        <div className="todos-list">
          {todos.map((t, index) => (
            <TodoCard key={t.id ?? index} todo={t} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
