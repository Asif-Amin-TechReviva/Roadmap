import React from 'react'
import { Typography, Box } from '@mui/material'

const Learn = () => (
  <Box sx={{ textAlign: { xs: 'left', sm: 'center' } }}>
    <Typography variant="h4" gutterBottom>
      Learn
    </Typography>
    <Typography variant="body1">
      Select a topic to start learning.
    </Typography>
  </Box>
)

export default Learn
