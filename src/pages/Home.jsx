import React from 'react'
import { Typography, Box } from '@mui/material'
import Canvas3D from '../three/Canvas3D'

const Home = () => (
  <>
    <Typography sx={{ textAlign: { xs: 'left', sm: 'center' } }} variant="h4" gutterBottom>
      Welcome to the 3D Learning Roadmap
    </Typography>
    <Typography sx={{ textAlign: { xs: 'left', sm: 'center' } }} variant="body1" gutterBottom>
      Explore HTML, CSS, JS, and React with visual, interactive examples.
    </Typography>
    <Box sx={{ height: { xs: 240, sm: 320, md: 420 }, width: { xs: '100%', sm: 'min(100%, 900px)' }, mx: { xs: 0, sm: 'auto' }, borderRadius: 2, overflow: 'hidden' }}>
      <Canvas3D />
    </Box>
  </>
)

export default Home
