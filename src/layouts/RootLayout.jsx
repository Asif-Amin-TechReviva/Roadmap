import React from 'react'
import { AppBar, Toolbar, Typography, Container, Box, Button } from '@mui/material'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import { Link as RouterLink, Outlet } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toggleMode } from '../features/ui/uiSlice'

const RootLayout = () => {
  const dispatch = useDispatch()
  const mode = useSelector((s) => s.ui.mode)

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static">
        <Toolbar>
          <MenuBookIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Roadmap 3D
          </Typography>
          <Button color="inherit" component={RouterLink} to="/">
            Home
          </Button>
          <Button color="inherit" component={RouterLink} to="/learn">
            Learn
          </Button>
          <Button color="inherit" onClick={() => dispatch(toggleMode())}>
            {mode === 'light' ? 'Dark' : 'Light'}
          </Button>
        </Toolbar>
      </AppBar>
      <Container sx={{ flexGrow: 1, py: { xs: 2, md: 3 } }}>
        <Outlet />
      </Container>
      <Box component="footer" sx={{ py: 2, textAlign: 'center', opacity: 0.7 }}>
        <Typography variant="body2">© {new Date().getFullYear()} Roadmap</Typography>
      </Box>
    </Box>
  )
}

export default RootLayout
