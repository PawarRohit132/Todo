import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {removeTodo, editTodo, addTodo} from '../features/todo/todoSlice'

function Todos() {
    
    const todos = useSelector(state => state.todos)
    const dispatch = useDispatch()

  const [todoText, setTodoText] = React.useState("");
  const [editId, setEditId] = React.useState(null);
  const [editText, setEditText] = React.useState("");

    const handleAdd = () => {
    if (todoText.trim() === "") return;
    dispatch(addTodo(todoText));
    setTodoText("");
  };

  const handleEdit = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  const handleUpdate = () => {
    if (editText.trim() === "") return;
    dispatch(editTodo({ id: editId, text: editText }));
    setEditId(null);
    setEditText("");
  };


  return (
    <>
     <div className="max-w-md mx-auto mt-10 p-5 bg-gray-800 text-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4 text-center">Todo App</h1>

      {/* Add Todo */}
      <div className="flex mb-4">
        <input
          type="text"
          className="flex-1 px-3 py-2 rounded-l-lg text-black"
          value={todoText}
          onChange={(e) => setTodoText(e.target.value)}
          placeholder="Add a todo"
        />
        <button
          onClick={handleAdd}
          className="bg-blue-500 px-4 rounded-r-lg hover:bg-blue-600"
        >
          Add
        </button>
      </div>

      {/* Todo List */}
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className="flex justify-between items-center mb-2 bg-gray-700 px-3 py-2 rounded">
            {editId === todo.id ? (
              <>
                <input
                  className="flex-1 px-2 py-1 text-black rounded"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button
                  onClick={handleUpdate}
                  className="ml-2 bg-green-500 px-2 rounded hover:bg-green-600"
                >
                  Update
                </button>
              </>
            ) : (
              <>
                <span>{todo.text}</span>
                <div>
                  <button
                    onClick={() => handleEdit(todo.id, todo.text)}
                    className="bg-yellow-500 px-2 rounded hover:bg-yellow-600 mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => dispatch(removeTodo(todo.id))}
                    className="bg-red-500 px-2 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
      
    </>
  )
}
export default Todos