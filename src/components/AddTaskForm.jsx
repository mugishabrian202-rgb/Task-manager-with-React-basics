import React from 'react'
import '../css/global.css'

import { useDispatch } from 'react-redux'

import { addTask } from '../redux/taskSlice'

function AddTaskForm() {
    const [taskText, setTaskText] = React.useState('')
    const dispatch = useDispatch()

    const handleAddTask = () => {
        if (taskText.trim()) {
            dispatch(addTask(taskText))
            setTaskText('')
        };

    }
    return (
        <div>
            <input type="text" value={taskText} onChange={(e) => setTaskText(e.target.value)} />
            <button onClick={handleAddTask}>Add Task</button>
        </div>
    )
}

export default AddTaskForm;
