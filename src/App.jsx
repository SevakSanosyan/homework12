import Header from './components/Header/Header'
import HeaderTwo from './components/Header/HeaderTwo'
import HeaderThree from './components/Header/HeaderThree'
import './App.css'
import { useRef, useEffect } from 'react'
import { Headerinfo } from './components/Header/HeaderInfo/Headerinfo'


function App({navLinks}) {
  const arajin = useRef(null)
  const erkrord = useRef(null)
  const errord = useRef(null)

  const scrollRef = () => {
    arajin.current.scrollIntoView({behavior : 'smooth'})
    erkrord.current.scrollIntoView({behavior : 'smooth'})
    errord.current.scrollIntoView({behavior : 'smooth'})
  }
  
  return (
    <div>
    < Header navLinks={navLinks} arajin={arajin} scrollRef ={scrollRef}/>
    < HeaderTwo navLinks={navLinks} erkrord={erkrord} scrollRef ={scrollRef}/>
    < HeaderThree navLinks={navLinks} errord={errord} scrollRef ={scrollRef}/>
   </div>
  )
}

export default App
