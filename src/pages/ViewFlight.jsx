import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { clearMessage } from '../store/airlineSlice'

const ViewFlight = () => {
  // 🔧 Redux hooks - get data and dispatch actions
  const dispatch = useDispatch()
  const { providers, message } = useSelector(state => state.airlines)
  
  // 🔍 Filter state - which provider type to show (All, Domestic, International)
  const [providerTypeFilter, setProviderTypeFilter] = useState('')

  // 📋 Get filtered list of flights based on selected filter
  const getFilteredFlights = () => {
    return providers.filter(provider => {
      // ✅ Only show Airlines (not other collections)
      const isAirline = provider.collection === 'Airlines' || !provider.collection
      
      // ✅ Check if matches selected type filter (or show all if no filter)
      const matchesFilter = providerTypeFilter === '' || provider.providerType === providerTypeFilter
      
      return isAirline && matchesFilter
    })
  }

  // 🎨 Get color/style for provider type badges
  const getBadgeClass = (type) => {
    if (type === 'Domestic') return 'badge badge--success'     // Green
    if (type === 'International') return 'badge badge--primary' // Blue  
    return 'badge badge--secondary' // Gray for others
  }

  // 📊 Get the filtered flights
  const filteredFlights = getFilteredFlights()

  return (
    <div className="container">
      {/* 📄 PAGE TITLE */}
      <div className="page-header">
        <h2>View AirlineProviders Information</h2>
      </div>

      {/* ✅ SUCCESS MESSAGE (shows after create/update/delete) */}
      {message && (
        <div className="alert alert--success">
          {message.text}
          <button 
            className="alert__close" 
            onClick={() => dispatch(clearMessage())}
          >
            ×
          </button>
        </div>
      )}

      {/* 🔍 FILTER DROPDOWN */}
      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ marginRight: '0.5rem' }}>
          Filter By Provider Type:
        </label>
        <select
          value={providerTypeFilter}
          onChange={(e) => setProviderTypeFilter(e.target.value)}
          style={{
            padding: '0.5rem',
            border: '1px solid #e5e7eb',
            borderRadius: '4px',
            minWidth: '150px'
          }}
        >
          <option value="">All Types</option>
          <option value="Domestic">Domestic</option>
          <option value="International">International</option>
        </select>
      </div>

      {/* 📊 FLIGHTS TABLE OR EMPTY MESSAGE */}
      <div className="table-container">
        {filteredFlights.length > 0 ? (
          // ✅ SHOW TABLE WITH FLIGHTS
          <table style={{ 
            width: '100%', 
            borderCollapse: 'collapse',
            backgroundColor: 'white',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            borderRadius: '8px',
            overflow: 'hidden'
          }}>
            {/* 📋 TABLE HEADER */}
            <thead>
              <tr style={{ backgroundColor: '#22c55e', color: 'white' }}>
                <th style={{ padding: '1rem', textAlign: 'center', fontWeight: 'bold' }}>
                  Provider Code
                </th>
                <th style={{ padding: '1rem', textAlign: 'center', fontWeight: 'bold' }}>
                  Provider Name
                </th>
                <th style={{ padding: '1rem', textAlign: 'center', fontWeight: 'bold' }}>
                  Provider Type
                </th>
              </tr>
            </thead>

            {/* 📝 TABLE ROWS (one for each flight) */}
            <tbody>
              {filteredFlights.map((flight, index) => (
                <tr key={flight.id || index} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  
                  {/* 🏷️ PROVIDER CODE (like 6E-, 9W-) */}
                  <td style={{ 
                    padding: '1rem', 
                    textAlign: 'center',
                    fontFamily: 'monospace', // Makes codes look technical
                    fontWeight: 'bold',
                    color: '#2563eb' // Blue color
                  }}>
                    {flight.providerCode}
                  </td>

                  {/* 🏢 AIRLINE NAME (like INDIGO, JET AIRWAYS) */}
                  <td style={{ 
                    padding: '1rem', 
                    textAlign: 'center',
                    fontWeight: '500'
                  }}>
                    {flight.providerName}
                  </td>

                  {/* ✈️ FLIGHT TYPE with colored badge */}
                  <td style={{ padding: '1rem', textAlign: 'center' }}>
                    <span className={getBadgeClass(flight.providerType)}>
                      {flight.providerType}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          // ❌ SHOW "NO FLIGHTS" MESSAGE
          <div style={{ 
            textAlign: 'center', 
            padding: '3rem',
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ color: '#6b7280', marginBottom: '1rem' }}>
              📭 No Airline Providers Found
            </h3>
            
            <p style={{ color: '#9ca3af', marginBottom: '2rem' }}>
              {providerTypeFilter 
                ? `No flights found with "${providerTypeFilter}" type.`  // Specific filter message
                : "No flights created yet. Start by adding your first airline!" // General message
              }
            </p>
            
            {/* 🚀 ACTION BUTTONS */}
            <div>
              <Link to="/create" className="btn btn--primary">
                ➕ Add New Flight
              </Link>
              
              {/* Show clear filter button only if filter is active */}
              {providerTypeFilter && (
                <button 
                  onClick={() => setProviderTypeFilter('')}
                  className="btn btn--outline"
                  style={{ marginLeft: '1rem' }}
                >
                  🔄 Clear Filter
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ViewFlight
