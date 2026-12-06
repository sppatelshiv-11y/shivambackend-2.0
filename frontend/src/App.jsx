import axios from 'axios'
import { useEffect, useState } from 'react'
import './App.css'
 

function App() {
  const [jokes, setJokes] = useState([])

  useEffect(() => {
    axios.get('http://localhost:3000/jokes')
      .then((response) => {
        setJokes(response.data)
      })
      .catch((error) => {
        console.error(error)
      })
  }, [])

  return (
    <>
      <h1>chai with shivam</h1>
      <p>jokes : {jokes.length}</p>

      {jokes.map((joke) => (
        <div key={joke.id}>
          <h2>{joke.title}</h2>
        </div>
      ))}
    </>
  )
}

export default App
