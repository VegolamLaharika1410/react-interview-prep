import React from 'react'
import { useEffect } from 'react';

export const MouseTracker = ({track}) => {
    useEffect(()=>{
        function handleMouseMove(e){
            if(track==="x"){
                console.log("Mouse X :",e.clientX);
            }
            else{
                console.log("Mouse Y : ",e.clientY);
            }
        }
        window.addEventListener("mousemove",handleMouseMove);
        console.log(`now tracking ${track.toUpperCase()} cordinate`);
        
        // return ()=>{
        //     window.removeEventListener("mousemove",handleMouseMove);
        // console.log(`now tracking ${track.toUpperCase()} cordinate`);
        //     }

    },[track])
  return (
    <div>MouseTracker {track.toUpperCase()}</div>
  )
}
