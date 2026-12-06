import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import { Stack } from '@mui/material';


const Header = () => {
  return (
    <>
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{backgroundColor:"skyblue",color:"blue"}}>
        <Toolbar>
         
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 ,fontSize:30}}>
            Employee Details
          </Typography>
          <Stack direction={"row"} sx={{gap:10,fontSize:20}}>

 <Link style={{textDecoration:"none",color:"blue"}} to="/" >ADD</Link>
           <Link style={{textDecoration:"none",color:"blue"}} to="/display" >DISPLAY</Link>
            <Link style={{textDecoration:"none",color:"blue"}} to="/find" >FIND</Link>
          </Stack>
         
        </Toolbar>
      </AppBar>
    </Box>
    </>
  )
}

export default Header
