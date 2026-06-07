import { useState } from "react";

function App() {
  const[task, setTask] = useState("")
  const[todos, setTodos] = useState([]);
  const[message, setMessage] = useState();
  const[editIndex, setEditIndex] = useState(null);

  function addTodo() {
    if(task === "") {
      setMessage("please enter a task");
      return;
    }else {
      setTodos([...todos, task]);
      setMessage("");
      setTask("");
    }
  }


  function updateTodo() {
    const updatedTodos = [...todos]
    updatedTodos[editIndex] = task;
    setTodos(updatedTodos);
    setTask("");
    setEditIndex(null);
  }


  function deleteTodos(indexTodelete) {
    const updatedTodos = todos.filter((_, index) => index !== indexTodelete);
    setTodos(updatedTodos);
  }

  return(
    <div>
      <h1>add todo</h1>
      <input type="text" placeholder="enter task" value={task} onChange={(e) => setTask(e.target.value)}></input>
      <button onClick={addTodo}>click me</button>
         <button onClick={updateTodo}>edit todo</button>
      <h1>{message}</h1>

      {todos.map((todo, index) => (
        <div key={index}>
          <h1>{todo}</h1>
          <button onClick={() => {
            setTask(todo);
            setEditIndex(index);
          }}>Edit</button>
          <button onClick={() => deleteTodos(index)}>Delete</button>
        </div>
      ))}
    </div>
  )
};

export default App;