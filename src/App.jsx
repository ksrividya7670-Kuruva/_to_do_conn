import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'
import TodoItem from './compnents/TodoItem'
import TodoForm from './compnents/TodoForm'
import { TodoProvider } from './contexts'

const API_URL = 'http://localhost:5000/api/todos'

function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchTodos = async () => {
    try {
      const response = await axios.get(API_URL)
      setTodos(response.data)
    } catch (error) {
      console.error('Error fetching todos:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  const addTodo = async (todo) => {
    try {
      const response = await axios.post(API_URL, todo)
      setTodos((prev) => [response.data, ...prev])
    } catch (error) {
      console.error('Error adding todo:', error)
    }
  }

  const updateTodo = async (id, todo) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, todo)
      setTodos((prev) => prev.map((prevTodo) => (prevTodo.id === id ? response.data : prevTodo)))
    } catch (error) {
      console.error('Error updating todo:', error)
    }
  }

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`)
      setTodos((prev) => prev.filter((each) => each.id !== id))
    } catch (error) {
      console.error('Error deleting todo:', error)
    }
  }

  const toggleComplete = async (id) => {
    try {
      const todoToToggle = todos.find(t => t.id === id)
      if (!todoToToggle) return

      const response = await axios.put(`${API_URL}/${id}`, { completed: !todoToToggle.completed })
      setTodos((prev) => prev.map((prevTodo) => (prevTodo.id === id ? response.data : prevTodo)))
    } catch (error) {
      console.error('Error toggling complete:', error)
    }
  }

  return (
    <>
      <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}>
        <div className='bg-[#172842] min-h-screen py-8'>
          <div className='w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white'>
            <h1 className='text-2xl font-bold text-center mb-8 mt-2'>Manage Your Todos</h1>
            <div className='mb-4'>
              <TodoForm />
            </div>
            
            {loading ? (
              <div className="text-center py-4">Loading todos...</div>
            ) : (
              <div className="flex flex-wrap gap-y-3">
                {todos.map((todo) => (
                  <div key={todo.id} className='w-full '>
                    <TodoItem todo={todo} />
                  </div>
                ))}
                {todos.length === 0 && !loading && (
                  <div className="text-center w-full py-4 text-gray-400">No todos yet. Add one!</div>
                )}
              </div>
            )}
          </div>
        </div>
      </TodoProvider>
    </>
  )
}

export default App
