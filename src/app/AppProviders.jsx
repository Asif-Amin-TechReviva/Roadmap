import React from 'react'
import { Provider, useSelector } from 'react-redux'
import { ThemeProvider, CssBaseline } from '@mui/material'
import { store } from './store'
import { buildTheme } from './theme'

const Themed = ({ children }) => {
  const mode = useSelector((s) => s.ui.mode)
  const theme = React.useMemo(() => buildTheme(mode), [mode])
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}

export const AppProviders = ({ children }) => (
  <Provider store={store}>
    <Themed>{children}</Themed>
  </Provider>
)

export default AppProviders

