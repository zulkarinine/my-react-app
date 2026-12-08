import { useState, useEffect } from "react";
// import { Trash2, Plus } from "lucide-react";

// type Todo = {
//   id: number;
//   title: string;
//   completed: boolean;
// };

const API_URL = "http://localhost:3001/todos";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);

  const [input, setInput] = useState("");

  const fetchTodos = () => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setTodos(data);
        console.log(data)
      });
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = () => {
    if (!input.trim()) return;
    const payload = {
      title: input.trim(),
      completed: false,
    };

    fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }).then(() => fetchTodos());


    setInput("");
  };

const toggleTodo = (id, completed) => {
    fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({completed : !completed}),
    }).then(() => fetchTodos());
  };

 const deleteTodo = (id) => {
    fetch(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    }).then(() => fetchTodos());
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-xl bg-white shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center mb-6">Todo App</h1>

        <div className="flex gap-2 mb-6">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="Add a todo..."
            className="flex-1 rounded-lg border px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={addTodo}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Add
          </button>
        </div>

        <ul className="space-y-3">
          {todos.length === 0 && (
            <li className="text-center text-gray-500">No todos yet.</li>
          )}

          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between rounded-lg border p-3"
            >
              <label className="flex items-center gap-3 cursor-pointer flex-1">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id, todo.completed)}
                  className="h-5 w-5"
                />

               <span
               style={{
                textDecoration: todo.completed ? "line-through" : "none",
                color: todo.completed ? "gray" : "black"}}
                >
                    {todo.title}
                </span>
            </label>
            <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500 hover:text-red-700"
              >
               Delete 
            </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}


// GET    /todos
// GET    /todos/1
// POST   /todos
// PUT    /todos/1
// PATCH  /todos/1
// DELETE /todos/1
 