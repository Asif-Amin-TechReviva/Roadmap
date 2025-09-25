import React from 'react'
import { Box, Button, Stack, Typography } from '@mui/material'

const CodeBlock = ({ language = 'html', code = '' }) => {
  const [copied, setCopied] = React.useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1200)
    } catch {}
  }
  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
        <Typography variant="caption" sx={{ opacity: 0.8 }}>{language.toUpperCase()}</Typography>
        <Button size="small" onClick={copy}>{copied ? 'Copied' : 'Copy'}</Button>
      </Stack>
      <pre className="code-block"><code>{code}</code></pre>
    </Box>
  )
}

export default CodeBlock

