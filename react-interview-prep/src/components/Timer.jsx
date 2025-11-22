import React, { useEffect, useState } from 'react'

export const Timer = () => {
    const [count,setCount]=useState(0);

    useEffect(()=>{
        console.log("Timer started")
        const interval=setInterval(()=>{
            console.log("Timer Running")
            setCount(prev=>prev+1);
        },1000);
        return ()=>{
            clearInterval(interval);
            console.log('useEffect stopped');
        }
    },[]);
  return (
    <div>
        <h1>Timer which shows the time {count}
        </h1>
        </div>
  )
}
