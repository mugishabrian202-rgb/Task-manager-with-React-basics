# Task Manager React Project

## Overview

This project is a simple Task Manager built with React and Redux. It demonstrates key React concepts including **functional components**, **class components with lifecycle methods**, **React hooks**, **props and state**, **Redux for state management**, and the **Virtual DOM**. The code is organized for clarity and educational value.

---

## Key Concepts Explained

### 1. Functional Components

Functional components are JavaScript functions that return JSX. They are the modern standard in React and can use hooks for state and side effects.

**Example:**  
`AddTaskForm` and `Home` are functional components.  
```jsx
function AddTaskForm() {
    const [taskText, setTaskText] = React.useState('');
    // ...
    return (
        <div>
            <input ... />
            <button ...>Add Task</button>
        </div>
    );
}
```

### 2. Class Components & Lifecycle Methods

Class components use ES6 classes and can access lifecycle methods like `componentDidMount` and `componentDidUpdate`.  
**Example:**  
`TaskList` is a class component:
```jsx
class TaskList extends Component {
    componentDidMount() {
        // Runs once after mounting
    }
    componentDidUpdate() {
        // Runs after every update
    }
    render() {
        // Renders the UI
    }
}
```

### 3. React Hooks

Hooks let you use state and other React features in functional components.  
- `useState` manages local state.
- `useDispatch` and `useSelector` connect to Redux.

**Example:**  
```jsx
const [username, setUsername] = React.useState('');
const dispatch = useDispatch();
```

### 4. Props and State

- **Props** are inputs passed from parent to child components. They make components reusable and configurable.
- **State** is data managed within a component. Changing state triggers a re-render.

**Example:**  
```jsx
// Passing props
<TaskList tasks={tasks} />

// Using state
const [taskText, setTaskText] = React.useState('');
```

### 5. Redux

Redux is used for global state management.  
- **Slices** (`userSlice`, `taskSlice`) define state and actions.
- **Store** combines slices and provides state to the app.
- Components use `useDispatch` to send actions and `connect` or `useSelector` to read state.

**Example:**  
```js
// Dispatching an action
dispatch(addTask(taskText));

// Reading state
const tasks = useSelector(state => state.tasks);
```

### 6. Virtual DOM

React uses a virtual DOM to efficiently update the UI. When state or props change, React calculates the minimal changes needed and updates only those parts of the real DOM, improving performance.

---

## Project Structure

- **src/components/**: Reusable UI components (`AddTaskForm`, `TaskList`)
- **src/pages/**: Page-level components (`Home`, `LoginPage`)
- **src/redux/**: Redux slices and store
- **src/css/**: Global styles

---

## How It Works

1. **LoginPage**: User enters a username and logs in. Uses hooks and Redux to manage authentication.
2. **Home**: Displays the task manager. Uses functional components and hooks.
3. **AddTaskForm**: Lets users add tasks. Demonstrates hooks and local state.
4. **TaskList**: Shows tasks. Implemented as a class component to demonstrate lifecycle methods.
5. **Redux**: Manages tasks and user authentication globally.
6. **Styling**: Uses CSS variables for light/dark themes.

---

## Educational Highlights

- **Functional vs Class Components**: See both styles in action.
- **Lifecycle Methods**: Alerts and logs in `TaskList` show when components mount and update.
- **Hooks**: Used for state and Redux in functional components.
- **Props & State**: Data flows from parent to child via props; components manage their own state.
- **Redux**: Centralized state management for tasks and authentication.
- **Virtual DOM**: React efficiently updates only changed parts of the UI.

---

## Muyigerageze murebe

1. Clone the repo.
2. Run `npm install` and `npm start`.
3. Explore the code and experiment with components, hooks, and Redux!

---

This project was done to explain more practically about the last session we had, better if **teachers** did than students; I hope this explain everything well

Kevin was here 🤫