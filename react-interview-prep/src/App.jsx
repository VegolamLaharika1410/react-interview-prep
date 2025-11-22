import { useState } from 'react'
import './App.css'
import { Timer } from './components/Timer'
import { MouseTracker } from './components/MouseTracker';
import Welcome from './components/Welcome';

function App() {
  const [showTimer,setShowTimer]=useState(false);
  const [track,setTrack]=useState("x");

  return (
    <>
      {/* <button onClick={()=>setShowTimer(prev=>!prev)}>
        {showTimer?"stopTimer":"startTimer"}
      </button>
      {showTimer && <Timer/>} */}
      {/* <button onClick={()=>setTrack(track==="x"?"y":"x")}>
        Toggle Tracking ({track==="x"?"Y":"X"})
      </button>
      <MouseTracker track={track}/> */}
      
      <Welcome/>
    </>
  )
}

export default App
