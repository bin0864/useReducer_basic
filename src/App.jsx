import { useState } from 'react'
// import Counter from './component/Counter'
// import Todolist from './component/Todolist'
import MyComponent from './component/MyComponent'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Todolist/>
      <Counter/> */}
      <MyComponent/>
    </>
  )
}

export default App
