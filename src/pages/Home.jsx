import React from 'react'
import '../css/global.css'

import AddTaskForm from '../components/AddTaskForm'
import TaskList from '../components/TaskList'

const Home = () => {
    return (
        <div className="container">
            <h2>Task Manager</h2>
            <AddTaskForm />
            <TaskList />
        </div>
    )
}

export default Home;
