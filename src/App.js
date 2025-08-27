import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);

  const [isLoading, setIsLoading] = useState(false);

  const handleFetchTodos = () => {
    setIsLoading(true);
    fetch("https://jsonplaceholder.typicode.com/todos/", {
      //methods
      method: "GET", //bydefault fetch API GET req hi bhejta hai
    })
      .then((response) => response.json())
      .then((data) => {
        setTodos(data);
        setIsLoading(false);
      }) //console.log(data));
      //Fetch returns a promise, so .then mei lena hoga
      .catch((err) => {
        setIsLoading(false);
        console.log(err);
      });
  };
  return (
    <div>
      <button onClick={handleFetchTodos}>Fetch Todos</button>
      <h1>Todo Titles</h1>
      {isLoading && <p>Loading...</p>}
      {!isLoading && todos.length > 0 && (
        <ul>
          {todos.map((todo) => {
            return <li key={todo.id}>{todo.title}</li>;
          })}
        </ul>
      )}
    </div>
  );
}

export default App;
