import { useState, useEffect } from "react";

function App() {
  const [todos, setTodos] = useState([]);

  const [isLoading, setIsLoading] = useState(false);

  const [error, setError] = useState(false);

  // const handleFetchTodos = () => {
  //   setIsLoading(true);
  //   fetch("https://jsonplaceholder.typicode.com/todos/ajhjg", {
  //     //methods
  //     method: "GET", //bydefault fetch API GET req hi bhejta hai
  //   })
  //     .then((response) => {
  //       if (!response.ok) throw new Error(); //This will push the error in .catch block, earlier it was not putting so DOM pe Something went wrong likha nahi aa rha tha jo Humne button click wale ke niche define kia hai.
  //       return response.json();
  //     })
  //     .then((data) => {
  //       setTodos(data);
  //       setIsLoading(false);
  //     }) //console.log(data));
  //     //Fetch returns a promise, so .then mei lena hoga
  //     .catch((err) => {
  //       setIsLoading(false);
  //       setError(true);
  //       console.log(err);
  //     });
  // };

  //Handling the above block of commented code using async await instead of .then

  const handleFetchTodos = async () => {
    setIsLoading(true);

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos/"
      );
      if (!response.ok) throw new Error();

      const data = await response.json();
      setTodos(data);
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      setError(true);
      console.log(err);
    }
  };

  useEffect(() => {
    handleFetchTodos();
  }, []); //Dependency mei handleFetchTools nahi denge infinite loop mei chala jyega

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
      {!isLoading && error && <p>Something went wrong!</p>}
    </div>
  );
}

export default App;
