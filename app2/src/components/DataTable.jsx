import React from 'react'
import { Table,TableContainer,TableHead,TableRow,TableCell,TableBody } from '@mui/material'
import { TableRows } from '@mui/icons-material'

const DataTable = () => {
    var mca=[
        {name:"Tiya",place:"EKM",age:20},
         {name:"Jimsy",place:"Angamaly",age:22},
          {name:"Gini",place:"aluva",age:21},

    ]
  return (
    <div style={{marginTop:"50px"}}>
      <TableContainer>
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Place</TableCell>
                    <TableCell>Age</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {mca.map((val,i)=>{
                    return(
                        <TableRow>
                            <TableCell>{val.name}</TableCell>
                             <TableCell>{val.place}</TableCell>
                              <TableCell>{val.age}</TableCell>
                        </TableRow>
                    )
                })}
            </TableBody>

           
        </Table>
      </TableContainer>
    </div>
  )
}

export default DataTable
