import Container from "@mui/material/Container";
import { Typography } from "@mui/material";
import "../css/TodoList.css";
import { useEffect, useReducer, useState, useMemo } from "react";
import ToDoListReducer from "../reducer/ToDoListReducer";
//import custom component
import TodoTask from "./TodoTask";
import FilterComponent from "./FilterComponent";
import InputComponent from "./InputComponent";
// import contexts
import { TaskContext, TaskDispatchContext } from "../contexts/ToDoContext";

export default function TodoList() {
  const [filter, setFilter] = useState("All"); //All Active Completed
  const [toDoList, dispatch] = useReducer(ToDoListReducer, []);
  let listItem = useMemo(
    () => displayTasksWithFilter(toDoList, filter),
    [toDoList, filter],
  );

  useEffect(() => {
    dispatch({
      type: "addFromLocalStorage",
      list: localStorage.getItem("Tasks"),
    });
  }, []);
  return (
    <TaskContext value={toDoList}>
      <TaskDispatchContext value={dispatch}>
        <Container maxWidth="sm" style={{ textAlign: "center" }}>
          <Typography variant="h2">To-Do List</Typography>
          <Typography variant="body1">
            Organize your tasks efficiently
          </Typography>
          <InputComponent />
          <FilterComponent filter={filter} setFilter={setFilter} />
          <div className="list-container">{listItem}</div>
        </Container>
      </TaskDispatchContext>
    </TaskContext>
  );
}

function displayTasksWithFilter(tasks, filter) {
  if (filter === "All") {
    return tasks.length === 0 ? (
      <p
        style={{
          color: "#777",
          padding: "40px 0",
        }}
      >
        No tasks yet. Add one above!
      </p>
    ) : (
      tasks.map((task) => <TodoTask task={task} key={task.id} />)
    );
  } else if (filter === "Active") {
    let list = tasks.filter((task) => !task.checked);
    return list.length === 0 ? (
      <p
        style={{
          color: "#777",
          padding: "40px 0",
        }}
      >
        No Active Tasks yet!
      </p>
    ) : (
      list.map((task) => <TodoTask task={task} key={task.id} />)
    );
  }

  let list = tasks.filter((task) => task.checked);
  return list.length === 0 ? (
    <p
      style={{
        color: "#777",
        padding: "40px 0",
      }}
    >
      No Completed Tasks yet!
    </p>
  ) : (
    list.map((task) => <TodoTask task={task} key={task.id} />)
  );
}
