import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import axios from 'axios'
import './App.css'

function App() {
  const [User, setUser] = useState(0)

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/todos/1")
      .then((response) => {
        setUser(response.data);   
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);



  return (
    <>
    <div className='bg-blue-100'>
      <h1>Todo Details</h1>
      <p><strong>ID:</strong> {User.id}</p>
      <p><strong>Title:</strong> {User.title}</p>
      <p>
        <strong>Status:</strong>{" "}
        {User.completed ? "Completed ✅" : "Not Completed ❌"}
      </p>
    </div>
      
    </>
  )
}

export default App

