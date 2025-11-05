🛩️ Airline Management System
A modern React-based web application for managing airline flight providers with full CRUD operations.

🏗️ Overall Architecture
React App + Redux Store + React Router + Local Storage
Frontend: React with modern hooks and components
State Management: Redux Toolkit for global state
Navigation: React Router for single-page app routing
Persistence: Browser localStorage for data storage
Styling: Clean CSS with responsive design

📁 Project Structure
airline-management-system/
├── src/
│   ├── pages/              → All main page components
│   │   ├── Dashboard.jsx   → Landing/home page
│   │   ├── CreateFlight.jsx → Add new flights
│   │   ├── ViewFlight.jsx  → Display flights table
│   │   ├── ModifyFlight.jsx → Edit existing flights
│   │   └── DeleteFlight.jsx → Remove flights
│   ├── store/              → Redux state management
│   │   ├── store.js        → Redux store configuration
│   │   └── airlineSlice.js → Flight data & actions
│   ├── App.jsx             → Main app with navigation
│   ├── App.css             → Navigation & layout styles
│   ├── index.css           → Global styles & components
│   └── main.jsx            → App entry point
├── public/                 → Static assets
├── package.json            → Dependencies & scripts
└── README.md               → This file

🔄 Complete User Flow
User clicks "Create Flight" 
→ BrowserRouter changes URL to /create
→ App renders CreateFlight component  
→ User fills form and submits
→ CreateFlight dispatches addProvider action
→ Redux Provider updates global state
→ ViewFlight component automatically re-renders with new data

🔄 Store Connection Flow:
text
main.jsx 
├── imports store from store.js
├── wraps App with <Provider store={store}>
└── makes store available to all components

store.js
├── imports airlineReducer from airlineSlice.js  
├── configures store with { airlines: airlineReducer }
└── exports configured store

airlineSlice.js
├── defines flight data structure and actions
├── exports { addProvider, updateProvider, deleteProvider, clearMessage }
└── exports default reducer

Components (CreateFlight, etc.)
├── import { useSelector, useDispatch } from 'react-redux'
├── import { addProvider } from '../store/airlineSlice'  
├── access data: useSelector(state => state.airlines)
└── dispatch actions: dispatch(addProvider(newFlight))
---------------
1. App Starts
App.jsx loads → Shows navigation bar → Renders current page

2. Navigation Bar
Dashboard | Create Flight | View Flights | Modify Flight | Delete Flight
User clicks any tab → React Router changes page
Active tab gets highlighted (blue underline)
Navigation stays visible on all pages

3. Five Main Pages
🏠 Dashboard
Purpose: Landing page with welcome message
What it shows: App title and subtitle
Action: User picks what to do next

✈️ Create Flight
User selects airline from dropdown (INDIGO, JET AIRWAYS, etc.)
Provider code auto-fills (6E-, 9W-, etc.)
User types provider type (Domestic/International/Low Cost/Full Service)
Clicks "Insert Flight" → Validates → Saves to Redux → Shows success → Redirects home

📋 View Flights
Shows table of all created flights
Can filter by provider type (dropdown)
Displays: Provider Code | Provider Name | Provider Type
Empty state with "Add Flight" button if no flights exist

✏️ Modify Flight
First: Choose which flight to edit (dropdown selection)
Then: Edit form appears with current values
Can change: Provider Code + Provider Type only (preserves airline name)
Clicks "Update Flight" → Validates → Saves changes → Redirects home

🗑️ Delete Flight
Enter Provider Code + Provider Type to search
System searches for matching flight
If found: Shows confirmation dialog with flight details
If confirmed: Deletes flight → Shows success → Redirects home

💾 Data Storage Flow
User Action → Redux Store → LocalStorage → Browser Memory
                ↓
         Updates UI immediately
Redux Store: Manages all flight data in memory for instant UI updates
LocalStorage: Persists data when browser refreshes
On App Load: Loads data from LocalStorage back to Redu

🎯 Boot Sequence:
Browser loads index.html with <div id="root">
Vite runs this main.jsx file
React renders the wrapped App into the root div
Redux store initializes with flight data from localStorage
Router reads current URL and shows appropriate page
App displays with navigation and page content
This is the launch pad that starts your entire airline management system! 🚀

🔧 Technology Stack
React 18: User interface and components with modern hooks
Redux Toolkit: Global state management (all flight data)
React Router: Page navigation (URL changes)
CSS3: Styling and responsive layout
LocalStorage: Data persistence across browser session
Vite: Fast development server and build tool

📊 Data Structure
Each flight record has:

javascript
{
  id: 123456789,              // Unique identifier
  providerName: "INDIGO",     // Airline name
  providerCode: "6E-",        // 3-character airline code
  providerType: "Domestic",   // Flight type
  collection: "Airlines"      // Data category
}

🎯 Key Features
✅ Create new flights - Form with airline selection and validation
✅ View all flights - Sortable table with filtering options
✅ Update existing flights - Edit codes and types while preserving data
✅ Delete flights - Safe deletion with confirmation dialog
✅ Filter flights by type - Dropdown filtering (Domestic/International/etc.)
✅ Auto-generate provider codes - Codes auto-fill based on airline selection
✅ Form validation - Prevents errors with real-time feedback
✅ Data persistence - Survives browser refresh and restart
✅ Responsive design - Works on desktop, tablet, and mobile
✅ User-friendly interface - Clean, intuitive design with visual feedback


🏗️ App Architecture Layers:
📊 The Wrapper Hierarchy:
text
React.StrictMode           🔒 Development safety checks
└── Provider (Redux)       🏪 Global state management  
    └── BrowserRouter      🧭 URL routing system
        └── App            📱 Our airline app
            ├── Navigation 🧭 Top nav bar
            └── Routes     📄 Page content
                ├── Dashboard
                ├── CreateFlight  
                ├── ViewFlight
                ├── ModifyFlight
                └── DeleteFlight


🎯 What Each Layer Provides:
🔒 React.StrictMode
Development safety - Warns about deprecated React features
Double rendering - Helps catch side effects in development
Future-proofing - Prepares app for future React versions

🏪 Redux Provider
Global state access - All components can read/write flight data
useSelector() - Components can subscribe to state changes
useDispatch() - Components can trigger actions (add/edit/delete flights)

🧭 BrowserRouter
URL routing - /create shows CreateFlight, /view shows ViewFlight
Navigation hooks - Components can use useNavigate(), useParams()
NavLink components - Navigation items get active styling automatically

📱 App Component
Layout structure - Navigation bar + main content area
Route definitions - Maps URLs to specific page components
App-wide styling - CSS classes and responsive design