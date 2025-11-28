import React from 'react'
import TaskCard from '../TaskCard/TaskCard'
import "./TaskList.css"

const TaskList = ({ tasks, setTasks, handleEdit }) => {

  const handleClear = () => {
    setTasks([])
  }
  return (

    <div className='taskListBox'>
      <div className='taskListBoxFirst'>
        <p className='todoMsg'>Todo</p>
        <p className='taskNum'>{tasks.length}</p>
        <button onClick={handleClear} className='clearAll'>ClearAll</button>
      </div>
      <div className='taskListBoxSecond'>
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} setTasks={setTasks} tasks={tasks} handleEdit={handleEdit}/>
        ))}
      </div>

    </div>
  )
}

export default TaskList
