import React, { useState, useRef, useEffect } from 'react'
import "./App.css"
import Header from '../Header/Header'
import AddTask from '../AddTask/AddTask'
import TaskList from '../TaskList/TaskList'

const App = () => {

  const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem("taskList")) || []);
  const inputRef = useRef();
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [theme, setTheme] = useState(JSON.parse(localStorage.getItem("theme")) || "light");

  useEffect(() => {
    localStorage.setItem("taskList", JSON.stringify(tasks));
  }, [tasks] )

  useEffect(() => {
    document.body.className = theme
    localStorage.setItem("theme", JSON.stringify(theme));
  }, [theme])

  const handleEdit = (id) => {
    const currTask = tasks.find((task) => {
      return task.id === id
    })

    inputRef.current.value = currTask.name;
    setTaskToEdit(currTask)
  }

  return (
    <>
      <Header theme={theme} setTheme={setTheme}/>
      <AddTask tasks={tasks} setTasks={setTasks} inputRef={inputRef} taskToEdit={taskToEdit} setTaskToEdit={setTaskToEdit}/>
      <TaskList tasks={tasks} setTasks={setTasks} handleEdit={handleEdit}/>
    </>
  )
}

export default App
