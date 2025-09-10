
 import {useState} from "react";
 import { v4 as uuidv4 } from 'uuid' ;

export default function TodoList(){
    let [todos , setTodos] = useState([{task: "sample task" , id:uuidv4(), isDone : false}]);
    let [newTodo , setNewTodo] = useState("");

    let addNewTask = ()=>{
      // console.log("we have to a new task ");
      // setTodos([...todos , newTodo]);
      // setTodos([...todos , { task : newTodo  , id : uuidv4() }]);
      // setNewTodo("");
      //callback
      setTodos((prevTodos)=>{
        return [...prevTodos , {task:newTodo , id : uuidv4(), isDone :false}];
      });
      setNewTodo("");
    };

      let updateTodoValue = (event)=>{
    //   console.log(event.target.value);
    setNewTodo(event.target.value);
    };

    let deleteTodo =(id) =>{ 
     setTodos((prevTodos)=> todos.filter((prevTodos) => prevTodos.id != id));
  };

  let markAllDone = () =>{
  setTodos((prevTodos)=>{
     return prevTodos.map((todo)=>{
     return {
      ...todo , 
      isDone :true,
        // task : todo.task.toUpperCase(),

     };
    })
  });
}
 let markAsDone = (id) =>{
  setTodos((prevTodos)=>
    prevTodos.map((todo)=>{
      if(todo.id == id ){
        return {
          ...todo,
          isDone: true,

        };
      } else{
        return todo;
      }
    })
  );
};
  return (
     <div className="todo-container">
  <input placeholder="Add a task"  
    value={newTodo} 
    onChange={updateTodoValue} />

  <button className="add" onClick={addNewTask}>Add Task</button>
  <hr />
  <h4>Todo List</h4>
  <ul>
    {todos.map((todo) => (
      <li key={todo.id}>
        <span className={todo.isDone ? "done" : ""}>{todo.task}</span>
        <div>
          <button className="delete" onClick={() => deleteTodo(todo.id)}>Delete</button>
          <button className="done" onClick={() => markAsDone(todo.id)}>Mark As Done</button>
        </div>
      </li>
    ))}
  </ul>
  <button className="all-done" onClick={markAllDone}>Mark all as Done</button>
</div>

    );
}