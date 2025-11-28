import React from 'react'
import "./TaskCard.css"


const TaskCard = ({ task, setTasks, tasks, handleEdit }) => {

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => {
      return task.id != id 
    }));
  }


  return (
    <div className='taskCard'>
      <div className='innerTaskCard'>
        <p className='taskTitle'>{task.name}</p>
        <div>
            <i onClick={() => {
              handleEdit(task.id)
            }} className="bi bi-pencil-square iconEmoji edit"></i>
            <i onClick={() => {
              handleDelete(task.id)
            }} className="bi bi-trash3-fill iconEmoji delete"></i>
        </div>
      </div>
      <div className='dateTime'>
        <p>11:05:57 AM</p>
      </div>


    </div>
  )
}

export default TaskCard
