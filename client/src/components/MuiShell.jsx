import { ThemeProvider, createTheme } from '@mui/material';

// MUI is only used by the account and admin screens; keeping its theme here
// lets those screens load as a separate chunk, away from the public pages.
const theme = createTheme({
  palette: { primary: { main: '#217d41' }, secondary: { main: '#1f6f9c' } },
  typography: { fontFamily: '"Plus Jakarta Sans Variable", "Helvetica", "Arial", sans-serif' },
  shape: { borderRadius: 12 },
});

export default function MuiShell({ children }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
