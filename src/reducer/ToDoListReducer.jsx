export default function ToDoListReducer(todoList, action) {
  switch (action.type) {
    case "Add": {
      let newList = [
        ...todoList,
        {
          id: action.id,
          title: action.title,
          checked: false,
        },
      ];
      localStorage.setItem("Tasks", JSON.stringify(newList));
      return newList;
    }
    case "changeCompleted": {
      let newList = todoList.map((task) => {
        if (task.id === action.id)
          return {
            ...task,
            checked: !task.checked,
          };
        return task;
      });
      localStorage.setItem("Tasks", JSON.stringify(newList));
      return newList;
    }
    case "delete": {
      let newList = todoList.filter((task) => task.id !== action.id);
      localStorage.setItem("Tasks", JSON.stringify(newList));
      return newList;
    }
    case "UpdateTask": {
      let newList = todoList.map((task) => {
        if (task.id === action.id)
          return {
            ...task,
            title: action.updatedValue,
          };
        return task;
      });
      localStorage.setItem("Tasks", JSON.stringify(newList));
      return newList;
    }
    case "addFromLocalStorage": {
      return JSON.parse(action.list)??[];
    }
    default: {
      console.error("the type is not defined in reducer function");
    }
  }
}
