import TodoList from "./components/TodoList";
import "./App.css";
import { blue } from "@mui/material/colors";

function App() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: " 100vw",
        height: "100vh",
        color:blue[400]
      }}
    >
      <TodoList />
    </div>
  );
}

export default App;
