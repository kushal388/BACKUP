import {createContext, useContext} from "react"


export const  ToDoContext =createContext({

    todos : [
        {
            id:1,
            todo: "ToDO msg",
            completed : false,
        }
    ],
    
    addTodo : (todo) => {},   // todo taken from todos⬆️
    updateTodo: (id, todo) => {},  //for update we need id and todo
    deleteTodo: (id) => {},         // for delete we only need id 
    toggleComplete: (id) => {}


})


export const useTodo =  () => {
    return useContext(ToDoContext)
}

export const ToDoProvider = ToDoContext.Provider