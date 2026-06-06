import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  let heroData=[
    {text1:"Dive into ",text2:" what you love "},
    {text1:"Indulge",text2:"Your Passion"},
    {text1:"Give in to",text2:"Your passion"},

  ]
  const[heroCount,setHeroCount]=useState(1);
  const[playStatus,setPlayStatus]=useState(true);

  return (
    <>
      <div>
        <Background playStatus={playStatus} heroCount={heroCount}/>
      </div>
    </>
  )
}

export default App
