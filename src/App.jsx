// 🔧 REACT IMPORTS - Core React functionality
import React from 'react'

// 🧭 ROUTER IMPORTS - For navigation between pages
import { Routes, Route, NavLink } from 'react-router-dom'

// 📄 PAGE IMPORTS - All our different pages/components
import Dashboard from './pages/Dashboard'       // Home page
import CreateFlight from './pages/CreateFlight' // Add new flights
import ViewFlight from './pages/ViewFlight'     // See all flights in table
import ModifyFlight from './pages/ModifyFlight' // Edit existing flights
import DeleteFlight from './pages/DeleteFlight' // Remove flights

// 🎨 STYLES - Our custom CSS styling
import './App.css'

// 🏠 MAIN APP COMPONENT - The root of our entire application
export default function App() {
  return (
    <div className="app">
      
      {/* 🧭 NAVIGATION BAR - Always visible at top of every page */}
      <nav className="nav">
        <div className="nav__container">
          
          {/* 🏠 HOME/DASHBOARD LINK - The main landing page */}
          <NavLink to="/" className="nav__item" end>
            Dashboard
          </NavLink>
          
          {/* ➕ CREATE NEW FLIGHT - Form to add airline providers */}
          <NavLink to="/create" className="nav__item">
            Create Flight
          </NavLink>
          
          {/* 📋 VIEW ALL FLIGHTS - Table showing all created flights */}
          <NavLink to="/view" className="nav__item">
            View Flights
          </NavLink>
          
          {/* ✏️ MODIFY EXISTING FLIGHT - Edit flight details */}
          <NavLink to="/modify" className="nav__item">
            Modify Flight
          </NavLink>
          
          {/* 🗑️ DELETE FLIGHT - Remove flights from system */}
          <NavLink to="/delete" className="nav__item">
            Delete Flight
          </NavLink>
          
        </div>
      </nav>

      {/* 📱 MAIN CONTENT AREA - Where page content is displayed */}
      <main className="main">
        
        {/* 🛤️ ROUTES - Defines which component shows for each URL */}
        <Routes>
          
          {/* 🏠 HOME PAGE (/) - Landing page with welcome message */}
          <Route path="/" element={<Dashboard />} />
          
          {/* ➕ CREATE PAGE (/create) - Form to add new flights */}
          <Route path="/create" element={<CreateFlight />} />
          
          {/* 📋 VIEW PAGE (/view) - Table of all flights with filters */}
          <Route path="/view" element={<ViewFlight />} />
          
          {/* ✏️ MODIFY PAGE (/modify or /modify/123) - Edit flight details
              The :id? makes the ID parameter optional */}
          <Route path="/modify/:id?" element={<ModifyFlight />} />
          
          {/* 🗑️ DELETE PAGE (/delete) - Search and delete flights */}
          <Route path="/delete" element={<DeleteFlight />} />
          
        </Routes>
        
      </main>
    </div>
  )
}
