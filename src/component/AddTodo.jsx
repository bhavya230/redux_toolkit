import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todos/todoSlice";

function AddTodo() {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  function addTodoHandler(e) {
    e.preventDefault();
    dispatch(addTodo(input));
    setInput("");
  }

  return (
    <div>
      <form onSubmit={addTodoHandler}>
        <input
          type="text"
          placeholder="enetr the todo"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        ></input>
        <button type="submit">ADD TODO</button>
      </form>
    </div>
  );
}

export default AddTodo;
