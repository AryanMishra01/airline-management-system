import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { deleteProvider, clearMessage } from '../store/airlineSlice'

const DeleteFlight = () => {
  // 🔧 Redux hooks and navigation
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { providers, message } = useSelector(state => state.airlines)

  // 📝 Form data - what user enters to find flight to delete
  const [searchData, setSearchData] = useState({
    providerCode: '',  // Code to search for (6E-, 9W-, etc.)
    providerType: ''   // Type to search for (Domestic, International)
  })

  // 🔍 Deletion state
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [flightToDelete, setFlightToDelete] = useState(null)
  const [notFoundMessage, setNotFoundMessage] = useState('')

  // ✈️ Available airline flights
  const availableFlights = providers.filter(p => p.collection === 'Airlines' || !p.collection)

  // 📋 SIMPLE VALIDATION FUNCTIONS

  // ✅ Check if provider code is valid (3 characters)
  const isCodeValid = () => {
    const code = searchData.providerCode
    return code && code.length === 3 && /^[A-Za-z0-9-]+$/.test(code)
  }

  // ✅ Check if provider type is selected
  const isTypeValid = () => {
    const validTypes = ['Domestic', 'International', 'Low Cost', 'Full Service']
    return searchData.providerType && validTypes.includes(searchData.providerType)
  }

  // ✅ Check if form is ready to search
  const canSearch = () => {
    return isCodeValid() && isTypeValid()
  }

  // 🔍 FIND FLIGHT TO DELETE
  const findFlightToDelete = () => {
    return availableFlights.find(flight => 
      flight.providerCode === searchData.providerCode.toUpperCase() && 
      flight.providerType === searchData.providerType
    )
  }

  // 📝 HANDLE INPUT CHANGES
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setSearchData(prev => ({ ...prev, [name]: value }))
    
    // Clear messages when user types
    setNotFoundMessage('')
  }

  // 🔍 SEARCH FOR FLIGHT TO DELETE
  const searchForFlight = (e) => {
    e.preventDefault()
    
    if (canSearch()) {
      const foundFlight = findFlightToDelete()
      
      if (foundFlight) {
        // ✅ Flight found - show confirmation
        setFlightToDelete(foundFlight)
        setShowConfirmation(true)
        setNotFoundMessage('')
      } else {
        // ❌ Flight not found - show error
        setNotFoundMessage(
          `❌ No flight found with code "${searchData.providerCode.toUpperCase()}" and type "${searchData.providerType}"`
        )
        setFlightToDelete(null)
      }
    }
  }

  // 🗑️ CONFIRM DELETION
  const confirmDeletion = () => {
    if (flightToDelete) {
      // Delete the flight
      dispatch(deleteProvider(flightToDelete.id))
      
      // Reset everything
      setSearchData({ providerCode: '', providerType: '' })
      setFlightToDelete(null)
      setShowConfirmation(false)
      setNotFoundMessage('')

      // 🏠 Go back to home after 2 seconds
      setTimeout(() => {
        dispatch(clearMessage())
        navigate('/')
      }, 2000)
    }
  }

  // ❌ CANCEL DELETION
  const cancelDeletion = () => {
    setShowConfirmation(false)
    setFlightToDelete(null)
  }

  return (
    <div className="container">
      <div className="provider-form">
        <h2>🗑️ Delete Flight</h2>

        {/* ✅ Success message */}
        {message && (
          <div className="alert alert--success">
            {message.text}
          </div>
        )}

        {/* ❌ Flight not found message */}
        {notFoundMessage && (
          <div className="alert alert--danger">
            {notFoundMessage}
          </div>
        )}

        {!showConfirmation ? (
          // 🔍 STEP 1: SEARCH FOR FLIGHT TO DELETE
          <div>
            <h3>Enter flight details to delete</h3>
            
            <form onSubmit={searchForFlight}>
              {/* 🏷️ PROVIDER CODE INPUT */}
              <div className="form-group">
                <label>Provider Code *</label>
                <input
                  type="text"
                  name="providerCode"
                  value={searchData.providerCode}
                  onChange={handleInputChange}
                  placeholder="e.g., 6E- or 9W-"
                  maxLength="3"
                  style={{ 
                    textTransform: 'uppercase',
                    borderColor: isCodeValid() ? '#d1d5db' : '#ef4444'
                  }}
                />
                <small style={{ color: '#6b7280', fontSize: '0.75rem' }}>
                  3 characters {isCodeValid() ? '✅' : '❌'} (6E-, SG-, I5-, G8-, 9W-, AI-)
                </small>
              </div>

              {/* ✈️ PROVIDER TYPE DROPDOWN */}
              <div className="form-group">
                <label>Provider Type *</label>
                <select
                  name="providerType"
                  value={searchData.providerType}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '4px',
                    fontSize: '1rem',
                    backgroundColor: 'white',
                    borderColor: isTypeValid() ? '#d1d5db' : '#ef4444'
                  }}
                >
                  <option value="">-- Select Type --</option>
                  <option value="Domestic">Domestic</option>
                  <option value="International">International</option>
                </select>
                <small style={{ color: '#6b7280', fontSize: '0.75rem' }}>
                  Select flight type {isTypeValid() ? '✅' : '❌'}
                </small>
              </div>

              {/* 🔍 SEARCH BUTTON */}
              <div className="form-actions">
                <button 
                  type="submit" 
                  className="btn btn--danger"
                  disabled={!canSearch()}
                >
                  🔍 Find & Delete Flight
                </button>
              </div>
            </form>

            {/* 🐛 Search status */}
            <div style={{ 
              marginTop: '1rem', 
              padding: '0.5rem', 
              backgroundColor: '#fef3c7', 
              fontSize: '0.8rem',
              border: '1px solid #fcd34d',
              borderRadius: '4px'
            }}>
              <strong>Search Status:</strong><br />
              Ready to Search: {canSearch() ? '✅ YES' : '❌ NO'}<br />
              Code: {searchData.providerCode || '❌ Not entered'} {isCodeValid() ? '✅' : '❌'}<br />
              Type: {searchData.providerType || '❌ Not selected'} {isTypeValid() ? '✅' : '❌'}<br />
              Available Flights: {availableFlights.length}
            </div>
          </div>
        ) : (
          // ⚠️ STEP 2: CONFIRMATION DIALOG
          <div style={{ textAlign: 'center' }}>
            <h3>⚠️ Confirm Deletion</h3>
            <p>Are you sure you want to delete this flight?</p>
            
            {/* Show flight details */}
            <div style={{
              backgroundColor: '#fef2f2',
              padding: '1.5rem',
              borderRadius: '8px',
              margin: '1rem 0',
              border: '2px solid #fecaca'
            }}>
              <h4 style={{ margin: '0 0 1rem 0', color: '#dc2626' }}>
                🗑️ Flight to Delete:
              </h4>
              <p><strong>Airline:</strong> {flightToDelete?.providerName}</p>
              <p><strong>Code:</strong> {flightToDelete?.providerCode}</p>
              <p><strong>Type:</strong> {flightToDelete?.providerType}</p>
            </div>

            <div style={{
              backgroundColor: '#fef3c7',
              padding: '1rem',
              borderRadius: '4px',
              margin: '1rem 0',
              border: '1px solid #fcd34d'
            }}>
              <p><strong>⚠️ Warning:</strong> This action cannot be undone!</p>
              <p>The flight will be permanently removed.</p>
            </div>
            
            {/* Confirmation buttons */}
            <div className="form-actions">
              <button 
                className="btn btn--outline" 
                onClick={cancelDeletion}
              >
                ❌ Cancel
              </button>
              <button 
                className="btn btn--danger" 
                onClick={confirmDeletion}
                style={{ marginLeft: '1rem' }}
              >
                🗑️ Delete Flight
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DeleteFlight
