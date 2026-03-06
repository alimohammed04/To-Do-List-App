import { useContext, useState } from "react";
import { Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { TaskDispatchContext } from "../contexts/ToDoContext";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { v4 as uuidv4 } from "uuid";
export default function InputComponent() {
  const [taskInput, setTaskInput] = useState("");
  const [open, setOpen] = useState(false);

  const dispatch = useContext(TaskDispatchContext);

  // to add task and open snackbar
  function handleClick() {
    if (taskInput.length !== 0) {
      dispatch({
        id: uuidv4(),
        type: "Add",
        title: taskInput,
      });
      setOpen(true);
      setTaskInput("")
    }
  }

  // to close stackbar
  function handleClose(event, reason) {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  }

  return (
    <div
      style={{
        display: "flex",
        margin: "15px 0",
      }}
      className="task-input"
    >
      <input
        type="text"
        placeholder="What need to be Done?"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
      />
      <Button variant="contained" startIcon={<AddIcon />} onClick={handleClick}>
        Add
      </Button>
      <Snackbar open={open} autoHideDuration={3000} onClose={handleClose}>
        <Alert
          onClose={handleClose}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          The Task Is Add Successfully!
        </Alert>
      </Snackbar>
    </div>
  );
}
