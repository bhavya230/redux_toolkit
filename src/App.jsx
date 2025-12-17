import "./App.css";
import AddTodo from "./component/addTodo";
import Todo from "./component/Todo";

function App() {
  return (
    <>
      <div>
        <h1>
          <AddTodo></AddTodo>
          <Todo></Todo>
        </h1>
      </div>
    </>
  );
}

export default App;
