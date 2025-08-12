import React, { useState } from 'react'
import { useTodo } from '../contexts/ToDoContext';

function TodoForm() {
    // individual todo
    const[todo ,setTodo] = useState('')
    const {addTodo} = useTodo() //.useTodo. from  toDocontext.js


 const add = (e)  => {
    e.preventDefault()

    // if no todo
    if(!todo) return
    addTodo({todo, completed:false})  // explanation ⬇️ // calling addto from app.jsx
    setTodo('')

    //addTodo({id:Date.now, todo:todo, completed: false})
    // id:Date.now is already added in todo 
    // and both key and valure are same we can keep key only todo:todo
 }
    

    return (
        // { /* on submit add will call⬆️   */ }
        <form onSubmit={add} className="flex"> 
            <input
                type="text"
                placeholder="Write Todo..."
                className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
                value={todo}
                onChange={(e) => setTodo(e.target.value)}

            />
            <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0">
                Add
            </button>
        </form>
    );
}

export default TodoForm;


