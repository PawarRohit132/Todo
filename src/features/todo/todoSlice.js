import { createSlice,nanoid } from "@reduxjs/toolkit";


const initialState = {
    todos: JSON.parse(localStorage.getItem("todos")) || [{ id: 1, text: "Hello world" }]
}


export const todoSlice = createSlice({
    name : 'todo',
    initialState,
    reducers : {
        addTodo : (state, action)=>{
            const todo = {
                id: nanoid(),
                text : action.payload
            }
            state.todos.push(todo)
            localStorage.setItem("todos", JSON.stringify(state.todos));
            
        },
        removeTodo : (state, action)=>{
            state.todos = state.todos.filter((todo)=> todo.id !== action.payload)
            localStorage.setItem("todos", JSON.stringify(state.todos));
        },
        editTodo : (state, action) =>{
            state.todos = state.todos.map((todo)=>(
                todo.id === action.payload.id ? {...todo, text:action.payload.text} : todo
            ))
            localStorage.setItem("todos", JSON.stringify(state.todos));
        }
    }
})

export const {addTodo,removeTodo, editTodo} = todoSlice.actions

export default todoSlice.reducer