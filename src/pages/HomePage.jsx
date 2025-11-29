import React, { useEffect, useState } from "react";
import NewTask from "../components/NewTask";
import TodoItem from "../components/TodoItem";
import Spinner from "../components/Spinner";
import { toast } from "react-toastify";
import { DiVim } from "react-icons/di";
const HomePage = () => {
  const [users, setUsers] = useState([]);
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);

  function delay() {
    return new Promise((resolve) => setTimeout(resolve, 300));
  }

  const addTask = async (task) => {
    setLoading(true);
    setTodos((prevTodos) => [...prevTodos, task]);
    await delay();
    setLoading(false);
    toast.success("Successfully Added!");
  };
  const deleteTask = (id) => {
    setTodos((prevTodos) => prevTodos.filter((_, i) => i !== id));
    toast.success("Successfully Deleted!");
  };

  const updateTask = (task, id) => {
    setTodos((prevTodos) => prevTodos.map((t, i) => (i === id ? task : t)));
    toast.success("Successfully Updated!");
  };

  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://jsonplaceholder.typicode.com/todos");
        const data = await res.json();
        setUsers(data);
        console.log(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);

  return (
    <>
      {loading ? (
        <Spinner />
      ) : (
        users.map((user, i) => (
          <div key={i}>
            {user.id} {user.title}
          </div>
        ))
      )}
      <NewTask addTask={addTask}></NewTask>

      {loading ? (
        <Spinner loading={loading} />
      ) : (
        todos.length > 0 && (
          <ul className="bg-gray-200 rounded-md shadow-sm p-4">
            {todos.map((todo, index) => (
              <TodoItem
                key={index}
                id={index}
                todo={todo}
                deleteTask={deleteTask}
                updateTask={updateTask}
              ></TodoItem>
            ))}
          </ul>
        )
      )}
    </>
  );
};

export default HomePage;
