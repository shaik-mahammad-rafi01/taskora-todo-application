import { useState } from "react";
import "./AddTodoModel.css";

interface AddTodoModalProps {
  onClose: () => void;
  onAdd: (todo: { title: string; isCompleted: boolean }) => void;
  initialTitle?: string;
  initialIsCompleted?: boolean;
  titleText?: string;
}

const AddTodoModal = ({
  onClose,
  onAdd,
  initialTitle = "",
  initialIsCompleted = false,
  titleText = "Add New Todo",
}: AddTodoModalProps) => {
  const [title, setTitle] = useState(initialTitle);
  const [isCompleted, setIsCompleted] = useState(initialIsCompleted);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!title.trim()) return;

    onAdd({
      title: title.trim(),
      isCompleted,
    });

    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{titleText}</h2>

        <form onSubmit={handleSubmit}>
          <label>Todo Task</label>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter your task"
          />

          <label>Completion Status</label>
          <select
            value={String(isCompleted)}
            onChange={(event) => setIsCompleted(event.target.value === "true")}
          >
            <option value="false">Not Completed</option>
            <option value="true">Completed</option>
          </select>

          <div className="modal-actions">
            <button type="button" onClick={onClose}>
              Cancel
            </button>

            <button type="submit">Confirm</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTodoModal;