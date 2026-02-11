import { Typography,Button,TextField} from '@mui/material'
import React, { useState } from 'react'

const StateBasics = () => {
    var name = "Jimsy"
    var car = "BMW"

    //hook
    var[varname,functionname] = useState("myVariable")
    var[myCar,setMyCar] = useState("BMW")
    var[input,setInput] = useState();
    var[out,setOut] = useState();

    const changeName =()=>{
        setMyCar("Benz")
    }
    const inputVal = (e) =>{
        console.log(e.target.value);
        setInput(e.target.value)
    }
    const addName =()=>{
        setOut(input);
    }

  return (
    <div>
    <Typography variant='h3'>Welcome {myCar}</Typography>
    <Button variant ='contained' onClick={changeName}>change</Button><br /><br />
    <Button variant='contained' onClick={()=>{setMyCar("Aura")}}>Switch</Button><br /><br />
    <Typography varient='h2'>Hello {out}</Typography>
    <TextField variant="outlined" label="Input your name" onChange={inputVal}/>
    <br /><br />
    <Button variant="contained" onClick={addName}>Add</Button>
    </div>
  )
}

export default StateBasics
