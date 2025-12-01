import { useState } from 'react';
import NewTodo from './components/NewTodo';
import Todos from './components/Todos';
import Todo from './models/todo';
function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const addTodoHandler = (todoText: string): void => {
    const newTodo = new Todo(todoText);
    setTodos([...todos, newTodo])
  }
  const deleteTodo = (key: string): void => {
    console.log(key);
  }
  console.log("todos", todos)
  return (
    <div >
      <NewTodo onAddTodo={addTodoHandler} />
      <Todos items={todos} deleteTodo={deleteTodo} />
    </div>
  );
}

export default App;
