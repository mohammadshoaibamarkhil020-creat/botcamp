import React from 'react'
import Header from './components/Header'
import Herosection from './components/Herosection'
import Secondsection from './components/secondsection'
import Products from './components/products'
import Modren from './components/Modren'
import Explore  from './components/Explore'
import Question from './components/question'
function App() {
  return (
    <div className='px-15 ' >
      <Header/>
      <Herosection/>
      <Secondsection/>
      <Products/>
      <Modren/>
      <Explore/>
      <Question/>

    </div>
  )
}

export default App