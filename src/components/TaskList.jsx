import React, { Component } from "react";
import '../css/global.css'

import { connect } from "react-redux";

import { toggleTask, deleteTask } from "../redux/taskSlice";

class TaskList extends Component {
    componentDidMount(){
        console.log('TaskList mounted');
        alert('TaskList component has been mounted');
    }
    componentDidUpdate(){
        console.log('TaskList updated');
        alert('TaskList component has been updated or deleted in this case');
    }
    
    render(){
        const { tasks, toggleTask, deleteTask } = this.props;

        return (
            <ul>
                {
                    tasks.map(task => (
                        <li key={task.id}>
                            <span 
                                onClick={() => toggleTask(task.id)}
                                style={{ textDecoration: task.completed ? 'line-through' : 'none', cursor: 'pointer' }}
                            >
                                {task.text}
                            </span>
                            <button style={{ marginLeft: '10px' }} onClick={() => deleteTask(task.id)}>Delete</button>
                        </li>
                    ))
                }
            </ul>
        )
    }
}

const mapStateToProps = (state) => ({ tasks: state.tasks });
const mapDispatchToProps = { toggleTask, deleteTask };

export default connect(mapStateToProps, mapDispatchToProps)(TaskList);