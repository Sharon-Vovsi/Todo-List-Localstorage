import { useState, useEffect } from "react";

//localstorage version
const TODOS_KEY = "todos";

function loadTodos() {
  return JSON.parse(localStorage.getItem(TODOS_KEY)) || [];
}

function saveTodos(todos) {
  localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
}


function App() {
  console.log("Component rendering…");
  const [inputTodo, setInputTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [editTodo, setEditTodo] = useState({
    id: null,
    desc: "",
    completed: false,
  });

  // Load todos on mount
  useEffect(() => {
  const stored = loadTodos();
  setTodos(stored);
  }, []);


  // Add new todo
  function addTodo() {
  if (!inputTodo.trim()) return;

  const newTodo = {
    todo_id: crypto.randomUUID(), // or Date.now()
    todo_desc: inputTodo.trim(),
    todo_completed: false,
  };

  const current = loadTodos();
  const updated = [...current, newTodo];

  saveTodos(updated);
  setTodos(updated);
  setInputTodo("");
  }


  // Enter edit mode (unchanged)
  function enableEdit(todo) {
    setEditMode(true);
    setEditTodo({
      id: todo.todo_id,
      desc: todo.todo_desc,
      completed: !!todo.todo_completed,
    });
  }

  // Update todo
  function updateTodo(e) {
  e.preventDefault();

  const current = loadTodos();
  const updated = current.map((t) =>
    t.todo_id === editTodo.id
      ? {
          ...t,
          todo_desc: editTodo.desc,
          todo_completed: editTodo.completed,
        }
      : t
  );

  saveTodos(updated);
  setTodos(updated);
  setEditMode(false);
  }

  // Toggle completed status
  function toggleCompleted(todo) {
  const current = loadTodos();
  const updated = current.map((t) =>
    t.todo_id === todo.todo_id
      ? { ...t, todo_completed: !t.todo_completed }
      : t
  );

  saveTodos(updated);
  setTodos(updated);
  }



  // Delete one todo
  function deleteTodo(todo) {
  const current = loadTodos();
  const updated = current.filter((t) => t.todo_id !== todo.todo_id);

  saveTodos(updated);
  setTodos(updated);
  }


  // Delete all todos
  function clearAllTodos() {
  saveTodos([]);
  setTodos([]);
  }


  // ----------------- EDIT MODE VIEW -----------------

  if (editMode) {
    return (
      <form
        onSubmit={updateTodo}
        className="flex flex-col items-center gap-8 pt-8 pb-24 bg-blue-50"
      >
        <div className="text-2xl">Edit Todo</div>

        <div className="flex gap-4">
          <label className="text-xl">Description:</label>
          <input
            className="text-xl rounded-lg shadow-md"
            type="text"
            value={editTodo.desc}
            onChange={(e) =>
              setEditTodo({ ...editTodo, desc: e.target.value })
            }
          />
        </div>

        <div className="flex gap-4">
          <label className="text-xl">Completed:</label>
          <input
            type="checkbox"
            checked={editTodo.completed}
            onChange={(e) =>
              setEditTodo({ ...editTodo, completed: e.target.checked })
            }
          />
        </div>

        <button className="bg-green-600 hover:bg-green-500 text-white py-1 px-2 rounded-md">
          Save Changes
        </button>
      </form>
    );
  }

  // ----------------- MAIN VIEW -----------------

  return (
    <div className="flex flex-col items-center gap-8 pt-8 pb-32 bg-blue-50">
      <div className="text-2xl">Todo List localStorage</div>

      <div className="flex gap-2">
        <input
          className="text-xl rounded-lg shadow-md"
          type="text"
          placeholder="Enter Todo"
          value={inputTodo}
          onChange={(e) => setInputTodo(e.target.value)}
        />
        <button
          onClick={addTodo}
          className="text-lg bg-red-600 hover:bg-red-500 text-white py-1 px-2 rounded-xl"
        >
          Add
        </button>
        <button
          onClick={clearAllTodos}
          className="text-lg bg-gray-500 hover:bg-gray-400 text-white py-1 px-2 rounded-xl"
        >
          Clear
        </button>
      </div>

      {todos.length > 0 && (
        <div className="flex flex-col gap-2 border border-indigo-500 bg-blue-200 rounded-lg p-2 w-2/5">
          {todos.map((todo) => (
            <div
              className="flex items-center justify-between bg-blue-200 rounded-md p-2 text-black"
              key={todo.todo_id}
            >
              <div className="flex gap-2 items-center">
                <input
                  type="checkbox"
                  checked={!!todo.todo_completed}
                  onChange={() => toggleCompleted(todo)}
                />
                <div className="text-lg">{todo.todo_desc}</div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => enableEdit(todo)}
                  className="bg-green-600 hover:bg-green-500 text-white py-1 px-2 rounded-md"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteTodo(todo)}
                  className="bg-red-600 hover:bg-red-500 text-white py-1 px-2 rounded-md"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
