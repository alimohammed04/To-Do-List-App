import { useContext } from "react";
import { TaskContext } from "../contexts/ToDoContext";

export default function FilterComponent({ filter, setFilter }) {
  let tasks = useContext(TaskContext);
  function handleClick(filter) {
    setFilter(filter);
  }
  return (
    <div className="filter-buttons">
      <button
        className={filter === "All" ? "selected" : ""}
        onClick={() => handleClick("All")}
      >
        All({tasks.length})
      </button>
      <button
        className={filter === "Active" ? "selected" : ""}
        onClick={() => handleClick("Active")}
      >
        Active({tasks.filter(task=>!task.checked).length})
      </button>
      <button
        className={filter === "Completed" ? "selected" : ""}
        onClick={() => handleClick("Completed")}
      >
        Completed({tasks.filter(task=>task.checked).length})
      </button>
    </div>
  );
}
