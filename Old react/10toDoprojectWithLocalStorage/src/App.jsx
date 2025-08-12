import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { ToDoProvider } from './contexts/ToDoContext'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'

function App() {
  const [todos, setTodos] = useState([])


  // below todo comming from todos.todo from 'ToDoContext.js'
  const addTodo = (todo) => { 
    //setTodos((prev) => [todo, ...prev])       // we use the destructing and prev to keep the existing to do    
    setTodos((prev) => [{id:Date.now(), ...todo}, ...prev])
  }


  // it takes the existing value compare with id if there any update replace todo otherwise keep the oldtodo
  const updateTodo = (id, todo) => {
    setTodos((prev) => prev.map((prevTodo) =>  (prevTodo.id === id ? todo : prevTodo)))
  }

  // to delete  use filter
  // delete looks like a new array 
  const deleteTodo =(id) => {
    setTodos((prev) => prev.filter((prevTodo) => (prevTodo.id !== id )))
  }

  // if it is matching change to through otherwise keep the same
  //{...prevTodo, completed : !prevTodo.completed }
  // keep the prevtodo and check making contradict of completed value  
  const toggleComplete = (id) => {
    setTodos((prev) => prev.map((prevTodo) =>  (prevTodo.id === id ? {...prevTodo, completed : !prevTodo.completed } : prevTodo)))
    
  }


  /*
  localStorage.setItem("lastname", "Smith");
  localStorage.getItem("lastname");
  */

  // useEffect : to load the all the to do when refresh

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"))

    if(todos && todos.length>0 ){
      setTodos(todos)
    }
  },[])



  useEffect(() => {
    localStorage.setItem("todos" , JSON.stringify(todos))
  }, [todos])

  

  return (
    <ToDoProvider value = {{todos, addTodo, updateTodo, deleteTodo, toggleComplete}}>
        <div className="bg-[#172842] min-h-screen py-8">
                    <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                        <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                        <div className="mb-4">
                            {/* Todo form goes here */} 
                            <TodoForm/>
                        </div>
                        <div className="flex flex-wrap gap-y-3">
                            {/*Loop and Add TodoItem here */}
                            { todos.map((todo) => ( 
                              <div key={todo.id} className='w-full'>
                                  <TodoItem todo={todo}/>
                              </div>
                            ))}
                        </div>
                    </div>
                </div>

     </ToDoProvider>      
  )
}

export default App
