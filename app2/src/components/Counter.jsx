

import { Button, Typography } from '@mui/material'
import React, { useState } from 'react'


const Counter = () => {
    var[count,setCount] = useState(0)
    const inc =()=>{
    setCount(++count)
    }
    // const dec =()=>{
    //  setCount(--count)
    
  return (
    <div style={{marginLeft:'40%',marginTop:'15%'}}>
        <Typography variant='h2'>Count:{count}</Typography>
        
         <Button variant="contained" color='success' onClick={()=>{setCount(++count)}}
         >+</Button> &nbsp;
           <Button variant="contained" color='error' onClick={()=>{setCount(--count)}}>-</Button>    
    </div>
  )
}

export default Counter
