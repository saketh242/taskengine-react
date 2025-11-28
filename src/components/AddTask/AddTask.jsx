import "./AddTask.css"

const AddTask = ({tasks, setTasks, inputRef, taskToEdit, setTaskToEdit}) => {


  const handleSubmit = () => {
    const now = new Date();
    if (!taskToEdit){
      // normal add task
       
      const newTask = {
        name: inputRef.current.value,
        id: now.getTime(),
        dateTime: now.toLocaleString()
      }
      setTasks([...tasks, newTask]);
      inputRef.current.value = ""
    } else {
      // now we are editing
      const newTaskName = inputRef.current.value
      const updatedTask = {
        name: newTaskName,
        id: taskToEdit.id,
        dateTime: now.toLocaleString()
      }
       setTasks(prev =>
        prev.map(t => (t.id === taskToEdit.id ? updatedTask : t))
      );
      inputRef.current.value = "";
      setTaskToEdit(null);
    }
  }

  return (
    <div className='addTaskBox'>
        <input name='task' type="text" placeholder='Add Task' ref={inputRef}/>
        <button onClick={handleSubmit}>{taskToEdit !== null ? "Update" : "Add Task"}</button>
    </div>
  )
}

export default AddTask
