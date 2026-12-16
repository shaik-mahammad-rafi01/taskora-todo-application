import "./TodoCard.css";
import type { todoItem } from "../../types/todo";

type TodoCardProps = {
  todo: todoItem;
  onDelete: (id: number) => void;
  onEdit: (todo: todoItem) => void;
};

const TodoCard = ({ todo, onDelete, onEdit }: TodoCardProps) => {
  return (
    <div className="card-container">
      <div className="card-row">
        <p className="title">{todo.title}</p>
        <div className="card-actions">
          <button
            className="edit-btn"
            type="button"
            aria-label="Edit todo"
            onClick={() => onEdit(todo)}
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
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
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
      </div>
      <p className={`status ${todo.isCompleted ? "completed" : "pending"}`}>
        {todo.isCompleted ? "Completed" : "Pending"}
      </p>
    </div>
  );
};

export default TodoCard;
