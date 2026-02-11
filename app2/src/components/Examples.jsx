import { Button, Stack, Typography } from '@mui/material'
import React, { useState } from 'react'

const Examples = () => {
    var [val,setVal] = useState()
    

  return (
    <div>
      <Typography variant="h2">Welcome To {val}</Typography>
      <Stack direction="row" spacing={2}>
        <Button variant='contained' color='secondary' onClick={()=>{setVal("Home")}}>Home</Button>
        <Button variant='contained' color='error' onClick={()=>{setVal("About Us")}}>About Us</Button>
        <Button variant='contained' color='success'onClick={()=>{setVal("Contact Us")}}>Contact Us</Button>
      </Stack>
    </div>
  )
}

export default Examples
