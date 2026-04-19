
import './App.css'
import { ThemeProvider} from '@emotion/react'
import {CssBaseline, createTheme, Button, Typography} from '@mui/material';
import styled from '@emotion/styled'
import { useMemo, useState } from 'react';
function App() {
const [theme, setTheme]= useState('light')
  const mode = useMemo(() => createTheme({
    palette: { mode:theme },
  }), [theme]);
const toggleTheme= ()=>{
  setTheme(theme === 'light' ? 'dark' : 'light')
}
  return (
    <>
      <ThemeProvider theme={mode}>
        <CssBaseline />
        <Typography>{theme !== 'dark' ? 'light' : 'dark'} Mode</Typography>
      <Button color='primary' onClick={toggleTheme}>Go to the {theme === 'light' ? 'dark' : 'light'} side</Button>

      </ThemeProvider>
    </>
  )
}

export default App
