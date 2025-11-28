import { useState } from 'react';
import './App.css';
import { Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [todos, setTodos] = useState([]); //'item1', 'item2', 'new item'
  const [newTodo, setNewTodo] = useState('');

  function addTodo() {
    // this updates "todos"
    setTodos([...todos, newTodo]);
    // ...todos = ['item1', 'item2']
    // [...todo, newTodo] = ['item1', 'item2', 'new item']
    // this resets the "newTodo" to "" (empty string)
    setNewTodo('');
  }

  return (
    <div className="m-3">
      <input
        type="text"
        value={newTodo}
        onChange={(event) => setNewTodo(event.target.value)}
      />
      <Button variant="primary" className="ms-3" onClick={addTodo}>
        Add
      </Button>
      <br />
      <h2>List</h2>
      {/* Showing the "todos" value */}
      <ul>
        {todos.map((todo) => (
          <li>{todo}</li>
        ))}
        {/*
        for(let i =0; i<todos.length; i++) {
          <li>{todos[i]}</li>
        } 
         */}
      </ul>
    </div>
  );
}

export default App;
