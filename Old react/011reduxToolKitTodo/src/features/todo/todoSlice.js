//part A
import { createSlice, nanoid } from "@reduxjs/toolkit";

// nanoid to generate unique ids


const initialState = {
        todos: [
            {
                id:1,
                text:"hello word!"
            }
        ]
}


export const todoSlice = createSlice({
    name:'todo',
    initialState,
    reducers: {
        addTodo : (state, action) => {
            // create a new todo as required
            const todo = {
                id: nanoid() ,
                text : action.payload
            }
            state.todos.push(todo) // passing to orginal Todos state line no 7
                                      
        },
        removeTodo : (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id!== action.payload)
        },
        
    }
})


export const {addTodo, removeTodo} = todoSlice.actions // export individual reducers which helps in components


export  default todoSlice.reducer // to import at stores // need all reucers 








//-----------------------------------------------

// part b

// import {createSlice, nanoid } from '@reduxjs/toolkit';

// const initialState = {
//     todos: [{id: 1, text: "Hello world"}]
// }



// export const todoSlice = createSlice({
//     name: 'todo',
//     initialState,
//     reducers: {
//         addTodo: (state, action) => {
//             const todo = {
//                 id: nanoid(), 
//                 text: action.payload
//             }
//             state.todos.push(todo)
//         },
//         removeTodo: (state, action) => {
//             state.todos = state.todos.filter((todo) => todo.id !== action.payload )
//         },
//     }
// })

// export const {addTodo, removeTodo} = todoSlice.actions

// export default todoSlice.reducer