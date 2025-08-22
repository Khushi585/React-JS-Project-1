import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import CardUi from './cardUi'
import ClassComponent from './ClassComponent'

function App() {
 

  return (
    <>
      <h1>My Projects</h1>
      <CardUi
        title="App Development"
        para="A React app to show live weather."
        image="https://img.freepik.com/premium-photo/detailed-photo-chameleons-eyes_129172-1206.jpg?w=360" />
      
      <ClassComponent
        title="Development"
        para="A React app to show live weather."
        image="https://img.freepik.com/premium-photo/detailed-photo-chameleons-eyes_129172-1206.jpg?w=360" />
    </>
  )
}

export default App
