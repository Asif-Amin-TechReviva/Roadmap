import React from 'react'
import { AppBar, Toolbar, Typography, Box, Button, IconButton, Drawer, List, ListItem, ListItemButton, ListItemText, Divider } from '@mui/material'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import MenuIcon from '@mui/icons-material/Menu'
import { Link as RouterLink, Outlet } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toggleMode } from '../features/ui/uiSlice'

const RootLayout = () => {
  const dispatch = useDispatch()
  const mode = useSelector((s) => s.ui.mode)
  const [open, setOpen] = React.useState(false)

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'HTML', to: '/html' },
  ]

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static">
        <Toolbar>
          <MenuBookIcon sx={{ mr: 1, display: { xs: 'none', sm: 'inline-flex' } }} />
          <IconButton
            color="inherit"
            sx={{ mr: 1, display: { xs: 'inline-flex', sm: 'none' } }}
            onClick={() => setOpen(true)}
            aria-label="open navigation"
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Roadmap
          </Typography>
          <Box sx={{ display: { xs: 'none', sm: 'inline-flex' }, gap: 1 }}>
            {navItems.map((item) => (
              <Button key={item.to} color="inherit" component={RouterLink} to={item.to}>
                {item.label}
              </Button>
            ))}
          </Box>
          <Button color="inherit" onClick={() => dispatch(toggleMode())} sx={{ ml: 1 }}>
            {mode === 'light' ? 'Dark' : 'Light'}
          </Button>
        </Toolbar>
      </AppBar>
      <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 260 }} role="presentation" onClick={() => setOpen(false)}>
          <List>
            {navItems.map((item) => (
              <ListItem key={item.to} disablePadding>
                <ListItemButton component={RouterLink} to={item.to}>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Divider />
          <List>
            <ListItem disablePadding>
              <ListItemButton onClick={() => dispatch(toggleMode())}>
                <ListItemText primary={`Switch to ${mode === 'light' ? 'Dark' : 'Light'} Mode`} />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, py: { xs: 2, md: 3 } }}>
        <Outlet />
      </Box>
      <Box component="footer" sx={{ py: 2, textAlign: 'center', opacity: 0.7 }}>
        <Typography variant="body2">© {new Date().getFullYear()} Roadmap</Typography>
      </Box>
    </Box>
  )
}

export default RootLayout
