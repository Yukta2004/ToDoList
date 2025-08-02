import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { MdEdit } from "react-icons/md";
import { MdDeleteForever } from "react-icons/md";


function App() {

  const [todo, setTodo] = useState("")  //single todo
  const [todos, setTodos] = useState([]) //array of todo
  const [showFinish, setshowFinish] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem('todos')
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem('todos'))
      setTodos(todos);
    }
  }, [])


  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("");
    saveToLS();
  }

  const handleEdit = (e, id) => {
    let t = todos.filter(item => item.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newTodos);
    saveToLS();
  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newTodos);
    saveToLS();
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
    saveToLS();
  }

  const saveToLS = () => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }

  const toggleFinish = (e) => {
    setshowFinish(!showFinish)
  }

  return (
    <>
      <Navbar />
      <div className=" mx-3 md:container  md:mx-auto my-5 rounded-xl p-5 bg-orange-100 min-h-[80vh] md:w-1/2 ">
        <h1 className="text-2xl text-center font-bold text-yellow-900">Welcome to iTask</h1>
        <p className="text-yellow-900 text-center">Your personal task manager</p>
        <h2 className='text-lg text-yellow-900 my-5 font-bold'>Add a Todo</h2>
        <div className="addTodo my-5 text-yellow-900  flex flex-row gap-4">
          <input type="text" onChange={handleChange} value={todo}  placeholder='Add Your Task Here' className='px-5 w-full rounded-md py-1' />
          <button onClick={handleAdd} disabled={todo.length <= 3} className='bg-orange-300 text-yellow-900 font-medium mx-5 px-4 py-1.5 rounded-lg hover:bg-yellow-900 hover:text-orange-300 disabled:bg-orange-950 disabled:hover:text-orange-900'>Save</button>
        </div>
        <input onChange={toggleFinish} type="checkbox" name="" checked={showFinish} id="" />Show Finish
        <h2 className="text-lg  font-bold text-yellow-900 ">Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <div className="text-yellow-900 italic font-bold font-style-italic ">No Todos Found</div>}
          {todos.map(item => {
            return (showFinish || !item.isCompleted) && <div key={item.id} className="todo flex w-full my-3 justify-between">
              <div className='flex gap-3 text-xs md:text-base'>
                <input onChange={handleCheckbox} name={item.id} id="" type="checkbox" checked={item.isCompleted} />
                <div className={`${item.isCompleted ? "line-through" : ""} md:w-full w-[80px] overflow-hidden`}>
                  {item.todo}
                </div>
              </div>
              <div className="button  items-center flex gap-3">
                <button onClick={(e) => handleEdit(e, item.id)} className='bg-orange-300 text-yellow-900 font-medium mx-3 px-4 py-1.5 rounded-lg hover:bg-yellow-900 hover:text-orange-300 '><MdEdit /></button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-orange-300 text-yellow-900 font-medium mx-3 px-4 py-1.5 rounded-lg hover:bg-yellow-900 hover:text-orange-300  '><MdDeleteForever /></button>
              </div>
            </div>
          })}
        </div>

      </div>
    </>
  )
}

export default App
