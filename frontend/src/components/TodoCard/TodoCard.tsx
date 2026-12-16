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
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            aria-hidden="true"
            focusable="false"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14H6L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4h6v2" />
          </svg>
        </button>
      </div>
      <p className={`status ${todo.isCompleted ? "completed" : "pending"}`}>
        {todo.isCompleted ? "Completed" : "Pending"}
      </p>
    </div>
  );
};

export default TodoCard;
