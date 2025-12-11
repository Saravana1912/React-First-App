// import logo from './logo.svg';
import React, { useState } from 'react';
import './App.css';
import TodoTable from './components/TodoTable';
import NewTodoForm from './components/NewTodoForm';
// import TodoRowItem from './components/TodoRowItem';
// import TodoColItem from './components/TodoColItem';


function App() {
  const [showAddNewTodoForm, setShowAddNewTodoForm] = useState(false)

  const [todos, setTodos] = useState([
    { rowNumber: 1, rowDescription: "Feed puppy", rowAssigned: "user1" },
    { rowNumber: 2, rowDescription: "Water plant", rowAssigned: "user2" },
    { rowNumber: 3, rowDescription: "Make dinner", rowAssigned: "user1" },
    { rowNumber: 4, rowDescription: "Charge phone battery", rowAssigned: "user3" }
  ])

  const addTodo = (description, assigned) => {
    console.log("the add todo button has been clicked")
    let rowNumber = 0;

    if (todos.length > 0) {
      rowNumber = todos[todos.length - 1].rowNumber + 1
    } else {
      rowNumber = 1;
    }
    const newTodo = {
      rowNumber: rowNumber,
      rowDescription: description,
      rowAssigned: assigned
    }
    setTodos(todos => [...todos, newTodo])
  }

  const deleteTodo = (deleteTodoRowNumber) => {
    let filtered = todos.filter(function (value) {
      return value.rowNumber !== deleteTodoRowNumber
    });
    setTodos(filtered)
  }

  return (
    <div className='mt-5 container'>
      <div className='card'>
        <TodoTable todoList={todos} deleteTodo={deleteTodo} />
        <button className='btn btn-primary' style={{ width: "150px" }}
          onClick={() => setShowAddNewTodoForm(!showAddNewTodoForm)} >
          {showAddNewTodoForm ? "Close New Todo" : "Add New Todo"}
        </button>
        {showAddNewTodoForm &&
          <NewTodoForm addTodo={addTodo} />
        }

      </div>
    </div>
  );
}

export default App;
