import "./TodoCard.css";
import type { todoItem } from "../../types/todo";

type TodoCardProps = {
  todo: todoItem;
  onDelete: (id: number) => void;
};

const TodoCard = ({ todo, onDelete }: TodoCardProps) => {
  return (
    <div className="card-container">
      <div className="card-row">
        <p className="title">{todo.title}</p>
        <button
          className="delete-btn"
          type="button"
          aria-label="Delete todo"
          onClick={() => onDelete(todo.id)}
        >
          🗑
        </button>
      </div>
      <p className={`status ${todo.isCompleted ? "completed" : "pending"}`}>
        {todo.isCompleted ? "Completed" : "Pending"}
      </p>
    </div>
  );
};

export default TodoCard;
