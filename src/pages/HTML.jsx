import React from 'react';
import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemText,
  Button,
  Stack,
  Drawer
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { htmlTopics } from '../data/htmlTopics';
import CodeBlock from '../components/CodeBlock';
import { htmlInterviewQA } from '../data/htmlInterview';

const HTML = () => {
  const [selected, setSelected] = React.useState(htmlTopics[0]);
  const [selectedExample, setSelectedExample] = React.useState(htmlTopics[0]?.examples?.[0] || null);
  const [view, setView] = React.useState('definition'); // 'definition' | 'examples' | 'interview'
  const [topicsOpen, setTopicsOpen] = React.useState(false);

  const onSelect = (t) => {
    setSelected(t);
    setSelectedExample(t?.examples?.[0] || null);
    setView('definition');
  };

  return (
    // ONE BOX with two sections: LEFT (topics) | RIGHT (content)
    <Box
      sx={{
        px: { xs: 2, md: 4 },
        py: { xs: 2, md: 4 },
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '280px 1fr' },
        gap: 3,
        alignItems: 'start'
      }}
    >
      {/* LEFT: Topics (sidebar) */}
      <Box>
        {/* Mobile trigger */}
        <Box sx={{ display: { xs: 'block', md: 'none' }, mb: 1 }}>
          <Button startIcon={<MenuIcon />} variant="outlined" onClick={() => setTopicsOpen(true)}>
            Topics
          </Button>
        </Box>

        {/* Desktop list */}
        <Box
          sx={{
            display: { xs: 'none', md: 'block' },
            position: 'sticky',
            top: 0,
            maxHeight: 'calc(100vh - 64px)',
            overflowY: 'auto'
          }}
        >
          <List dense>
            {htmlTopics.map((t) => (
              <ListItemButton
                key={t.id}
                selected={selected.id === t.id}
                onClick={() => onSelect(t)}
              >
                <ListItemText primary={t.title} />
              </ListItemButton>
            ))}
          </List>
        </Box>

        {/* Mobile drawer */}
        <Drawer anchor="left" open={topicsOpen} onClose={() => setTopicsOpen(false)}>
          <Box sx={{ width: 300 }} role="presentation" onClick={() => setTopicsOpen(false)}>
            <List>
              {htmlTopics.map((t) => (
                <ListItemButton
                  key={t.id}
                  selected={selected.id === t.id}
                  onClick={() => onSelect(t)}
                >
                  <ListItemText primary={t.title} />
                </ListItemButton>
              ))}
            </List>
          </Box>
        </Drawer>
      </Box>

      {/* RIGHT: Content */}
      <Box>
        {/* header: title + view buttons */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1,
            py: 1,
            mb: 2,
            position: 'sticky',
            top: 0,
            background: (t) => t.palette.background.default,
            borderBottom: (t) => `1px solid ${t.palette.divider}`,
            zIndex: 1
          }}
        >
          <Typography variant="h5" color="primary.main">
            {selected.title}
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button
              size="small"
              variant={view === 'definition' ? 'contained' : 'text'}
              onClick={() => setView('definition')}
            >
              Definition
            </Button>
            <Button
              size="small"
              disabled={!selected.examples || selected.examples.length === 0}
              variant={view === 'examples' ? 'contained' : 'text'}
              onClick={() => setView('examples')}
            >
              Examples
            </Button>
            <Button
              size="small"
              variant={view === 'interview' ? 'contained' : 'text'}
              onClick={() => setView('interview')}
            >
              Interview Questions
            </Button>
          </Stack>
        </Box>

        {/* body */}
        {view === 'definition' && (
          <Box>
            <Typography variant="h6" color="secondary.main" sx={{ mb: 1 }}>
              Definition
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>
              {selected.definition || selected.description}
            </Typography>
          </Box>
        )}

        {view === 'examples' && (
          <Box>
            <Typography variant="h6" color="secondary.main" sx={{ mb: 1 }}>
              Examples
            </Typography>
            {selected.examples?.length ? (
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '320px 1fr' },
                  gap: 2
                }}
              >
                <List dense sx={{ borderRight: { md: '1px solid' }, borderColor: { md: 'divider' } }}>
                  {selected.examples.map((ex) => (
                    <ListItemButton
                      key={ex.id}
                      selected={selectedExample?.id === ex.id}
                      onClick={() => setSelectedExample(ex)}
                    >
                      <ListItemText primary={ex.title} />
                    </ListItemButton>
                  ))}
                </List>

                <Box>
                  {selectedExample ? (
                    <>
                      <Typography variant="subtitle1" sx={{ mb: 0.5 }} color="primary.main">
                        {selectedExample.title}
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary' }}>
                        {selectedExample.explanation}
                      </Typography>
                      <CodeBlock language="html" code={selectedExample.html} />
                    </>
                  ) : (
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Select an example to view details.
                    </Typography>
                  )}
                </Box>
              </Box>
            ) : (
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                No examples yet for this topic.
              </Typography>
            )}
          </Box>
        )}

        {view === 'interview' && (
          <Box>
            <Typography variant="h6" color="secondary.main" sx={{ mb: 1 }}>
              Interview Questions
            </Typography>
            <List>
              {(
                (htmlInterviewQA.perTopic?.[selected.id] || []).concat(htmlInterviewQA.general || [])
              ).map((item, idx) => (
                <ListItemButton key={idx} disableRipple>
                  <ListItemText
                    primary={
                      <Typography variant="subtitle2" color="primary.main">
                        Q: {item.q}
                      </Typography>
                    }
                    secondary={
                      <Typography variant="body2" sx={{ mt: 0.5, color: 'text.secondary' }}>
                        A: {item.a}
                      </Typography>
                    }
                  />
                </ListItemButton>
              ))}
            </List>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default HTML;
