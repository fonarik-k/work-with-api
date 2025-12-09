import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState(null)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then(json => setData(json))
  }, [])

  return (
    <>
      <h1 className=''>Welcome User</h1>
      <p>Status board</p>

      <div className='box'>
        <div className='small'>
          <input type='checkbox'></input>

          <p className='departament'>IT</p>
          <p className='duration'>Full time</p>

          {data ? (
            <>
              <p className='id'>{data.id}</p>
              <p>{data.userId}</p>
              <p> {data.title}</p>
              <p> {data.completed ? "Yes" : "No"}</p>
            </>
          ) : (
            <p>Loading...</p>
          )}
        </div>
      </div>
    </>
  )
}

export default App
