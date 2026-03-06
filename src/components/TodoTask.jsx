import { Checkbox, IconButton } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useContext } from "react";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import "../css/task.css";
import { TaskDispatchContext } from "../contexts/ToDoContext";
import Swal from "sweetalert2";

export default function TodoTask({ task }) {
  let dispatch = useContext(TaskDispatchContext);

  function handleCheck(id) {
    dispatch({
      id: id,
      type: "changeCompleted",
    });
  }

  function handleDeleteTask(taskID) {
    {
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: "btn btn-success",
          cancelButton: "btn btn-danger",
        },
        buttonsStyling: true,
      });
      swalWithBootstrapButtons
        .fire({
          title: "Are you sure?",
          text: "You won't be able to revert this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, delete it!",
          cancelButtonText: "No, cancel!",
          reverseButtons: true,
        })
        .then((result) => {
          if (result.isConfirmed) {
            dispatch({
              id: taskID,
              type: "delete",
            });
            swalWithBootstrapButtons.fire({
              title: "Deleted!",
              text: "Your Task has been deleted.",
              icon: "success",
            });
          } else if (result.dismiss === Swal.DismissReason.cancel) {
            swalWithBootstrapButtons.fire({
              title: "Cancelled",
              text: "Deletion Is Cancelled :)",
              icon: "error",
            });
          }
        });
    }
  }
  async function handleUpdateTask(id, title) {
    const inputValue = title;
    const { value } = await Swal.fire({
      title: "Edit Your Task Title",
      input: "text",
      inputLabel: "Task Name",
      inputValue,
      showCancelButton: true,
      inputValidator: (value) => {
        if (!value) {
          return "You need to write something!";
        }
      },
    });
    dispatch({
      id: id,
      type: "UpdateTask",
      updatedValue: value || title,
    });
  }

  return (
    <div className="task">
      <Checkbox
        slotProps={{
          input: {
            "aria-label": "Checkbox demo",
          },
        }}
        icon={<CheckCircleOutlineIcon fontSize="large" />}
        checkedIcon={<CheckCircleIcon fontSize="large" />}
        checked={task.checked}
        onChange={() => handleCheck(task.id)}
      />
      <span className={`title ${task.checked && "checked"}`}>{task.title}</span>
      <IconButton
        aria-label="delete"
        onClick={() => handleUpdateTask(task.id, task.title)}
      >
        <EditIcon color="primary" />
      </IconButton>
      <IconButton aria-label="delete" onClick={() => handleDeleteTask(task.id)}>
        <DeleteIcon color="error" />
      </IconButton>
    </div>
  );
}
