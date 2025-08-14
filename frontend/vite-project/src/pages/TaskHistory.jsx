import React, {useState} from 'react'

function TaskHistory(){

    const [tasks, setTasks]= useState([]);
    const [newtask, setnewTask]= useState("");

    function handleChange(event){
        setnewTask(event.target.value);
    }

    function addTask(){
        setTasks(tasks => [...tasks,newtask]);
        setnewTask("");
    }

    function deleteTask(index){

    }

    return (
    <div className="taskhistory">
        <h1>Task History</h1>
        <div>
            <input 
            type="text"
            placeholder="Enter a task"
            value={newtask}
            onChange={handleChange}
            />
            <button
            className="addtaskbtn"
            onClick={addTask}>
                Add    
            </button>
        </div>

        <ol>
            {tasks.map((task,index)=>
            <li key={index}>
                <span className="text">{task}</span>
                <button
                className="deletetaskbtn"
                onClick={()=> deleteTask(index)}>
                    Delete
                </button>
            </li>
            )}
        </ol>
    </div>);
}

export default TaskHistory;