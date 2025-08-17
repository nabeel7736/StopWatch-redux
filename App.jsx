import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { start, stop, reset, tick } from './store';

const App = () => {

  const {time, running} =useSelector((state)=> state.stopwatch)
  const dispatch =useDispatch()

  useEffect(()=>{
    let interval;
    if(running){
      interval =setInterval(()=>{
        dispatch(tick())
      },1000)
    }
    return ()=> clearInterval(interval)
  },[running,dispatch])
  return (
    <div style={{textAlign:'center', marginTop:'50px'}}>
      <h1>Stop Watch</h1>
      <h2>{time}</h2>
      <button onClick={()=> dispatch(start())}>Start</button>
      <button onClick={()=> dispatch(stop())}>Stop</button>
      <button onClick={()=> dispatch(reset())}>Reset</button>
      
    </div>
  )
}

export default App
