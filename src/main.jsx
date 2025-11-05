// 🔧 REACT CORE IMPORTS - Essential React functionality
import React from 'react'
import ReactDOM from 'react-dom/client'  // Modern React 18 rendering

// 🧭 ROUTING IMPORT - Enables navigation between pages  
import { BrowserRouter } from 'react-router-dom'

// 🏪 REDUX IMPORTS - Global state management
import { Provider } from 'react-redux'   // Connects React components to Redux store
import { store } from './store/store'    // Our configured Redux store with flight data

// 📱 MAIN APP COMPONENT - The root component with navigation and pages
import App from './App.jsx'

// 🎨 GLOBAL STYLES - Base CSS for entire application
import './index.css'

// 🚀 APP STARTUP - Render the entire application to the DOM
ReactDOM.createRoot(document.getElementById('root')).render(
  
  // 🔒 STRICT MODE - Helps catch bugs and deprecated React features in development
  <React.StrictMode>
    
    {/* 🏪 REDUX PROVIDER - Makes store available to all components
        Any component can now use useSelector() and useDispatch() */}
    <Provider store={store}>
      
      {/* 🧭 BROWSER ROUTER - Enables URL-based navigation  
          Allows components to use NavLink, useNavigate(), etc.
          Handles /create, /view, /modify, /delete routes */}
      <BrowserRouter>
        
        {/* 📱 MAIN APP - Our airline management system
            Contains navigation bar and page routing */}
        <App />
        
      </BrowserRouter>
      
    </Provider>
    
  </React.StrictMode>
)
