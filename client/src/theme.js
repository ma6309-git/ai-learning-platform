import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  direction: 'rtl',
  palette: {
    mode: 'dark',
    primary: { main: '#8B5CF6' }, // סגול עז
    secondary: { main: '#06B6D4' }, // תכלת ניאון
    background: {
      default: '#0B0F19', // רקע הדף
      paper: '#161E2E',   // רקע הכרטיסים
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#9CA3AF',
    },
  },
  shape: { borderRadius: 12 },
  typography: { fontFamily: '"Assistant", sans-serif' },
});

export default theme;