import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { updateProvider, clearMessage } from '../store/airlineSlice'

const ModifyFlight = () => {
  // 🔧 Redux hooks and navigation
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { id } = useParams() // Get flight ID from URL (if provided)
  const { providers, message } = useSelector(state => state.airlines)

  // 📝 Component state
  const [selectedFlightId, setSelectedFlightId] = useState('')
  const [showEditForm, setShowEditForm] = useState(false)
  const [formData, setFormData] = useState({
    id: '',
    providerCode: '',
    providerType: ''
  })

  // ✈️ Get only airline flights (filter out other types)
  const availableFlights = providers.filter(p => p.collection === 'Airlines' || !p.collection)

  // 📋 SIMPLE VALIDATION FUNCTIONS

  // ✅ Check if provider code is valid (3 characters, letters/numbers/hyphens)
  const isCodeValid = () => {
    const code = formData.providerCode
    return code && code.length === 3 && /^[A-Za-z0-9-]+$/.test(code)
  }

  // ✅ Check if provider type is selected and valid
  const isTypeValid = () => {
    const validTypes = ['Domestic', 'International', 'Low Cost', 'Full Service']
    return formData.providerType && validTypes.includes(formData.providerType)
  }

  // ✅ Check if entire form is ready to submit
  const isFormReady = () => {
    return formData.id && isCodeValid() && isTypeValid()
  }

  // 🎯 FLIGHT SELECTION - when user picks which flight to edit
  const selectFlightToEdit = (flightId) => {
    const flight = availableFlights.find(f => f.id === parseInt(flightId))
    if (flight) {
      // Load flight data into form
      setFormData({
        id: flight.id,
        providerCode: flight.providerCode || '',
        providerType: flight.providerType || ''
      })
      setShowEditForm(true) // Show the edit form
    }
  }

  // 📝 HANDLE INPUT CHANGES
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  // 💾 SAVE CHANGES - preserve original data, only update what changed
  const saveChanges = (e) => {
    e.preventDefault()
    
    if (isFormReady()) {
      // Find original flight to keep all its data
      const originalFlight = availableFlights.find(f => f.id === formData.id)
      
      if (originalFlight) {
        // Update flight while keeping original data (like providerName)
        dispatch(updateProvider({
          ...originalFlight,        // Keep everything (name, etc.)
          providerCode: formData.providerCode.toUpperCase(), // Update code
          providerType: formData.providerType,              // Update type
          collection: 'Airlines'    // Ensure it stays as airline
        }))

        // 🏠 Go back to home after 2 seconds
        setTimeout(() => {
          dispatch(clearMessage())
          navigate('/')
        }, 2000)
      }
    }
  }

  // 🔙 GO BACK to flight selection
  const goBackToSelection = () => {
    setShowEditForm(false)
    setFormData({ id: '', providerCode: '', providerType: '' })
    setSelectedFlightId('')
  }

  // 🔄 AUTO-LOAD flight if ID is in URL (like /modify/123)
  useEffect(() => {
    if (id) {
      const flight = availableFlights.find(f => f.id === parseInt(id))
      if (flight) {
        setFormData({
          id: flight.id,
          providerCode: flight.providerCode || '',
          providerType: flight.providerType || ''
        })
        setShowEditForm(true)
        setSelectedFlightId(id)
      }
    }
  }, [id, providers])

  // Get current flight being edited
  const currentFlight = availableFlights.find(f => f.id === formData.id)

  return (
    <div className="container">
      <div className="provider-form">
        <h2>🛠️ Update Flight Details</h2>

        {/* ✅ Success message */}
        {message && (
          <div className="alert alert--success">
            {message.text}
          </div>
        )}

        {!showEditForm ? (
          // 📋 STEP 1: SELECT WHICH FLIGHT TO EDIT
          <div>
            <h3>Select a Flight to Modify</h3>
            
            <div className="form-group">
              <label>Choose Flight:</label>
              <select
                value={selectedFlightId}
                onChange={(e) => {
                  setSelectedFlightId(e.target.value)
                  if (e.target.value) {
                    selectFlightToEdit(e.target.value)
                  }
                }}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px',
                  fontSize: '1rem'
                }}
              >
                <option value="">-- Select a Flight --</option>
                {availableFlights.map(flight => (
                  <option key={flight.id} value={flight.id}>
                    {flight.providerCode} - {flight.providerName} ({flight.providerType})
                  </option>
                ))}
              </select>
            </div>
            
            {/* Show message if no flights exist */}
            {availableFlights.length === 0 && (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
                <p>📭 No flights available to modify.</p>
                <p>Create some flights first!</p>
              </div>
            )}
          </div>
        ) : (
          // ✏️ STEP 2: EDIT THE SELECTED FLIGHT
          <div>
            {/* Back button */}
            <button 
              type="button"
              onClick={goBackToSelection}
              className="btn btn--outline"
              style={{ marginBottom: '1.5rem' }}
            >
              ← Back to Selection
            </button>

            {/* Show which flight we're editing */}
            {currentFlight && (
              <div style={{
                backgroundColor: '#f0f9ff',
                padding: '1rem',
                borderRadius: '4px',
                marginBottom: '1.5rem',
                border: '1px solid #bfdbfe'
              }}>
                <h4 style={{ margin: '0 0 0.5rem 0', color: '#1e40af' }}>
                  ✏️ Editing: {currentFlight.providerName}
                </h4>
                <p style={{ margin: 0, color: '#6b7280', fontSize: '0.875rem' }}>
                  You can change the Provider Code and Provider Type
                </p>
              </div>
            )}

            <form onSubmit={saveChanges}>
              {/* 🏷️ PROVIDER CODE INPUT */}
              <div className="form-group">
                <label>Provider Code *</label>
                <input
                  type="text"
                  name="providerCode"
                  value={formData.providerCode}
                  onChange={handleInputChange}
                  placeholder="e.g., 6E- or 9W-"
                  maxLength="3"
                  style={{ 
                    textTransform: 'uppercase',
                    borderColor: isCodeValid() ? '#d1d5db' : '#ef4444'
                  }}
                />
                <small style={{ color: '#6b7280', fontSize: '0.75rem' }}>
                  Must be exactly 3 characters {isCodeValid() ? '✅' : '❌'}
                </small>
              </div>

              {/* ✈️ PROVIDER TYPE DROPDOWN */}
              <div className="form-group">
                <label>Provider Type *</label>
                <select
                  name="providerType"
                  value={formData.providerType}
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
                  Choose flight type {isTypeValid() ? '✅' : '❌'}
                </small>
              </div>

              {/* 💾 SAVE BUTTON */}
              <div className="form-actions">
                <button 
                  type="submit" 
                  className="btn btn--primary"
                  disabled={!isFormReady()}
                >
                  💾 Update Flight
                </button>
              </div>
            </form>

            {/* 🐛 Form status (helps debug) */}
            <div style={{ 
              marginTop: '1rem', 
              padding: '0.5rem', 
              backgroundColor: '#f8fafc', 
              fontSize: '0.8rem',
              border: '1px solid #e5e7eb',
              borderRadius: '4px'
            }}>
              <strong>Form Status:</strong><br />
              Ready to Save: {isFormReady() ? '✅ YES' : '❌ NO'}<br />
              Code Valid: {isCodeValid() ? '✅' : '❌'} ({formData.providerCode})<br />
              Type Valid: {isTypeValid() ? '✅' : '❌'} ({formData.providerType})
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ModifyFlight
