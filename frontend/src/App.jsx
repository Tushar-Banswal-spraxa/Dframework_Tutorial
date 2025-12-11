import { BrowserRouter as Router } from 'react-router-dom'
import { useStateContext } from '@durlabh/dframework-ui';
import { useEffect } from 'react';
import InnerComponent from './components/InnerComponent.jsx';
import { AppProvider } from './contexts/AppContext.jsx';

function App() {
  const { dispatchData } = useStateContext();

  useEffect(() => {
    dispatchData({ type: 'UPDATE_DATE_TIME', payload: 'MM/DD/YYYY hh:mm:ss A' });
    
    dispatchData({ type: 'SET_GRID_SETTINGS', payload: { 
      permissions: { 
        // Enable all CRUD operations for data grids
        edit: true,    // Allow editing existing records
        add: true,     // Allow adding new records
        export: true,  // Allow exporting data to Excel/CSV
        delete: true,  // Allow deleting records
        Url: `/api/` 
      } 
    }});
  }, [dispatchData]);
  return (
    <AppProvider>
      <Router>
        <InnerComponent />
      </Router>
    </AppProvider>
  )
}

export default App