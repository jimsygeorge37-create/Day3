import { Typography,Table,TableContainer,TableHead,TableRow,TableCell,TableBody } from '@mui/material'
import axios from 'axios';
import React, { useEffect, useState } from 'react'

const ApiData = () => {
    var[users,setUsers] = useState([]);
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then((chakka)=>{
            console.log(chakka)
            setUsers(chakka.data)
        })
        .catch((err)=>{
            console.log(err)
        })
    },[])
  return (
    <div>
      <Typography variant='h2'>Welcome to user page</Typography>
      <TableContainer>
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>UserName</TableCell>
                    <TableCell>email</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {users.map((val,i)=>{
                    return(
                        <TableRow>
                            <TableCell>{val.id}</TableCell>
                             <TableCell>{val.username}</TableCell>
                              <TableCell>{val.email}</TableCell>
                        </TableRow>
                    )
                })}
            </TableBody>

           
        </Table>
      </TableContainer>
    </div>
  )
}

export default ApiData
