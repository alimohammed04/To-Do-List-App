# To Do List in React

A simple and modern **To Do List** project built with **React**. This project is a great practice app for learning state management, side effects, reducers, component structure, and UI libraries in React.

## Project Goal
Build a task management app where users can:
- Add new tasks
- Edit tasks
- Delete tasks
- Mark tasks as completed
- Filter tasks
- Save tasks locally

## Technologies Used
- **React**
- **useState** for simple state management
- **useEffect** for side effects such as saving to local storage
- **useReducer** for handling complex task actions
- **Material UI (MUI)** for modern UI components
- **JavaScript (ES6+)**
- **CSS** or **MUI styling system**

## React Hooks Used

### 1. useState
Used for simple UI state such as:
- Input field value
- Filter status
- Edit mode
- Search text

### 2. useEffect
Used for side effects such as:
- Saving tasks to `localStorage`
- Loading tasks when the app starts
- Watching task changes

### 3. useReducer
Used for task operations because it makes the logic cleaner when the app grows.

Examples of actions:
- `ADD_TASK`
- `DELETE_TASK`
- `TOGGLE_TASK`
- `EDIT_TASK`
- `CLEAR_COMPLETED`

## Features
- Add task
- Delete task
- Mark as complete/incomplete
- Edit task
- Filter by:
  - All
  - Completed
  - Pending
- Store data in `localStorage`
- Responsive UI with Material UI
- Clean and reusable components

## Material UI Installation
Install Material UI with the following commands:

```bash
npm install @mui/material @emotion/react @emotion/styled
npm install @mui/icons-material
