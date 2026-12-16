import "./TodoCard.css";
import type { todoItem } from "../../types/todo";

const TodoCard = ({ todo }: { todo: todoItem }) => {
  return (
    <div className="card-container">
      <p className="title">{todo.title}</p>
      <p className={`status ${todo.isCompleted ? "completed" : "pending"}`}>
        {todo.isCompleted ? "Completed" : "Pending"}
      </p>
    </div>
  );
};

export default TodoCard;
