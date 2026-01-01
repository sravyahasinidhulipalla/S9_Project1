import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)
 return (
    <>
     <div>
        <img src="/boy.png" className="logo" alt="Image 1" />
        <img src="/boy.png" className="logo rotate round" alt="Image 2" />
  
      </div>

    
      <h1>Aesthetic girl</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      
      </div>
      <p className="read-the-docs">
        Click on the Aesthetic Girl and Rotate the image
      </p>
    </>
  )
}

export default App