import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { StateProvider, SnackbarProvider } from '@durlabh/dframework-ui';
import { HelmetProvider } from "react-helmet-async";
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

// Create root element and render the application with provider hierarchy
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SnackbarProvider SnackbarProps={{ autoHideDuration: 4000 }}>
      <StateProvider>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <HelmetProvider>
            <App />
          </HelmetProvider>
        </LocalizationProvider>
      </StateProvider>
    </SnackbarProvider>
  </StrictMode >
)