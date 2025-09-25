import { createTheme, responsiveFontSizes } from '@mui/material/styles'

export const buildTheme = (mode = 'light') => {
  const theme = createTheme({
    palette: { mode },
    components: {
      MuiButton: {
        styleOverrides: {
          root: { textTransform: 'none' },
        },
      },
      MuiContainer: {
        defaultProps: { maxWidth: false, disableGutters: true },
      },
    },
  })
  return responsiveFontSizes(theme)
}

export default buildTheme
