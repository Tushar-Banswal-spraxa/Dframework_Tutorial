# Frontend Setup Guide with Dframework-UI

This guide will walk you through creating a React frontend application using the Dframework-UI library.

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

## Step 1: Create a New Vite React Project

First, create a new Vite React project:

### Using npm:
```bash
npm create vite@latest my-app -- --template react
cd my-app
```

### Using yarn:
```bash
yarn create vite my-app --template react
cd my-app
```

## Step 2: Update Package.json

Your `package.json` should look like this after installing all dependencies:

```json
{
  "dependencies": {
    "@durlabh/dframework-ui": "https://github.com/durlabhjain/dframework-ui.git",
    "@emotion/react": "^11.11.4",
    "@emotion/styled": "^11.11.5",
    "@mui/icons-material": "^7.1.2",
    "@mui/material": "^7.1.2",
    "@mui/styles": "^6.4.8",
    "@mui/x-data-grid-premium": "7.11.0",
    "@mui/x-date-pickers": "^7.11.0",
    "@mui/x-license": "^7.0.0",
    "@mui/x-tree-view": "^7.22.1",
    "@vitejs/plugin-legacy": "^7.2.1",
    "dayjs": "^1.11.13",
    "formik": "^2.4.6",
    "i18next": "^25.2.1",
    "i18next-browser-languagedetector": "^8.2.0",
    "lodash": "^4.17.21",
    "react": "^19.1.1",
    "react-dom": "^19.1.1",
    "react-grid-layout": "^1.5.2",
    "react-helmet-async": "^2.0.5",
    "react-i18next": "^15.0.0",
    "react-router-dom": "^7.6.2",
    "yup": "^1.6.1"
  }
}
```
## Step 3: Install Required Dependencies

Install the necessary packages for your Dframework-UI project:

## Step 4: Configure Vite

Update your `vite.config.js` file to include proxy configuration and legacy browser support:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import legacy from '@vitejs/plugin-legacy'

// Vite configuration for React application with Dframework-UI
export default defineConfig({
  plugins: [
    react(),
    
    // Legacy plugin for backward compatibility with older browsers
    legacy({
      modernTargets: "since 2023-01-01, not dead",
      modernPolyfills: false,
      renderLegacyChunks: false
    })
  ],
  server: {
    port: 3000,
    
    // Proxy configuration to forward API requests to backend server
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        secure: false
      },
      
      headers: {
        // Set origin header for proper CORS handling
        Origin: 'https://localhost:3000'
      },
    }
  }
})
```

## Step 5: Setup Main Entry Point

Update your `src/main.jsx` file to include the required providers:

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
// Import essential providers from Dframework-UI library
import { StateProvider, SnackbarProvider } from '@durlabh/dframework-ui';
// Import Helmet provider for managing document head (title, meta tags, etc.)
import { HelmetProvider } from "react-helmet-async";

// Create root element and render the application with provider hierarchy
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* SnackbarProvider: Manages toast notifications throughout the app */}
    {/* autoHideDuration: Notifications will auto-hide after 4 seconds */}
    <SnackbarProvider SnackbarProps={{ autoHideDuration: 4000 }}>
      {/* StateProvider: Global state management for Dframework-UI components */}
      {/* Provides context for grid settings, date formats, permissions, etc. */}
      <StateProvider>
        {/* HelmetProvider: Enables dynamic document head management */}
        {/* Allows components to set page titles, meta tags, etc. */}
        <HelmetProvider>
          <App />
        </HelmetProvider>
      </StateProvider>
    </SnackbarProvider>
  </StrictMode>
)
```

## Step 6: Configure App Component

Update your `src/App.jsx` file to initialize the Dframework-UI context:

```jsx
import { BrowserRouter as Router } from 'react-router-dom'
// Import state context hook to access and modify global state
import { useStateContext } from '@durlabh/dframework-ui';
import { useEffect } from 'react';
import InnerComponent from './components/InnerComponent.jsx';

function App() {
  // Extract dispatchData function to update global state
  const { dispatchData } = useStateContext();

  useEffect(() => {
    // Configure global date-time format for the entire application
    // This format will be used by all date pickers and display components
    dispatchData({ type: 'UPDATE_DATE_TIME', payload: 'MM/DD/YYYY hh:mm:ss A' });
    
    // Set grid permissions and API base URL for all data grids
    dispatchData({ type: 'SET_GRID_SETTINGS', payload: { 
      permissions: { 
        // Enable all CRUD operations for data grids
        edit: true,    // Allow editing existing records
        add: true,     // Allow adding new records
        export: true,  // Allow exporting data to Excel/CSV
        delete: true,  // Allow deleting records
        
        // Base URL for all API calls - absolute path prevents routing conflicts
        // All grid operations will prepend this to their endpoints
        Url: `/api/` 
      } 
    }});
  }, []); // Empty dependency array - run only once on component mount

  return (
    <>
      {/* BrowserRouter enables client-side routing for the application */}
      <Router>
        {/* InnerComponent contains the main routing logic and components */}
        <InnerComponent />
      </Router>
    </>
  )
}

export default App
```

## Step 7: Create Components Directory and Router Component

Create the components directory and add your routing component:

```bash
mkdir src/components
```

Create `src/components/InnerComponent.jsx`:

```jsx
import Users from '../AppGrid/UserModel.js'
import { Routes, Route, useNavigate, useParams } from 'react-router-dom'
import { RouterProvider } from '@durlabh/dframework-ui';

export default function InnerComponent() {
    const navigate = useNavigate();
    const contextValue = {
        pathname: location.pathname,
        navigate: navigate,
        useParams
    };
    
    return (
        <>
        <RouterProvider value={contextValue}>
            <Routes>
                <Route path="/users" element={<Users.Grid />} />
                <Route path="/users/:id" element={<Users.Form />} />
            </Routes>
        </RouterProvider>
        </>
    );
}
```

## Step 8: Create Data Models

Create the AppGrid directory for your data models:

```bash
mkdir src/AppGrid
```

Create `src/AppGrid/UserModel.js`:

```javascript
import { UiModel } from '@durlabh/dframework-ui';

const Users = new UiModel({
    title: 'User',
    preferenceId: null,
    defaultSort: 'FirstName',
    showHistory: false,
    columns: [
        { field: 'UserId', width: 70 },
        { field: 'FirstName', label: 'First name', width: 130, type: 'string' },
        { field: 'LastName', label: 'Last name', width: 130, type: 'string' },
        { field: 'EmailId', label: 'Email', width: 200, type: 'string' },
        { field: 'PhoneNumber', label: 'Phone Number', width: 150, type: 'string' },
        { field: 'Address', label: 'Address', width: 100, type: 'string' },
    ]
});

export default Users;
```

## Step 9: Project Structure

Your final project structure should look like this:

```
src/
├── App.css
├── App.jsx
├── index.css
├── main.jsx
├── AppGrid/
│   └── UserModel.js
├── assets/
└── components/
    └── InnerComponent.jsx
```

## Step 10: Running the Project

### Development Mode

Using npm:
```bash
npm run dev
```

Using yarn:
```bash
yarn dev
```

### Build for Production

Using npm:
```bash
npm run build
```

Using yarn:
```bash
yarn build
```

### Preview Production Build

Using npm:
```bash
npm run preview
```

Using yarn:
```bash
yarn preview
```

## Key Features Included

1. **StateProvider**: Global state management for the application
2. **SnackbarProvider**: Toast notifications with 4-second auto-hide
3. **RouterProvider**: Routing context for navigation
4. **UiModel**: Data model configuration for grids and forms
5. **Proxy Configuration**: API requests forwarded to backend server
6. **Legacy Browser Support**: Compatibility with older browsers

## Important Notes

- Make sure your backend server is running on port 3001 for the proxy to work
- The `/api/` URL is configured as an absolute path to prevent routing issues
- Grid permissions are set to allow all operations (edit, add, export, delete)
- Date format is configured as 'MM/DD/YYYY hh:mm:ss A'

## Troubleshooting

### API Request Issues
If your API requests are going to wrong URLs (e.g., `/users/api/user/1` instead of `/api/user/1`), ensure:
1. The API URL in grid settings starts with `/` (absolute path)
2. Proxy configuration in `vite.config.js` is correct
3. Backend server is running on the specified port

### Package Installation Issues
If you encounter dependency conflicts:
1. Clear node_modules and package-lock.json/yarn.lock
2. Reinstall dependencies
3. Check for version compatibility

## Next Steps

1. Customize your data models in the `AppGrid` directory
2. Add more routes and components as needed
3. Configure additional UI settings through the StateProvider
4. Implement authentication and authorization if required
5. Add custom styling and themes