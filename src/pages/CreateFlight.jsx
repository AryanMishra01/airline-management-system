import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { addProvider, clearMessage } from '../store/airlineSlice'

// 🔗 Airline names mapped to their codes
const providerCodeMap = {
  "INDIGO": "6E-",
  "SPICEJET": "SG-",
  "AIR ASIA": "I5-",
  "GO AIR": "G8-",
  "JET AIRWAYS": "9W-",
  "AIR INDIA": "AI-"
};

const CreateFlight = () => {
  // 🔧 Redux hooks
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { providers, message } = useSelector(state => state.airlines)

  // 📝 Form data only (removed errors state)
  const [formData, setFormData] = useState({
    providerName: '',
    providerCode: '',
    providerType: '',
  })

  // 📋 VALIDATION FUNCTIONS
  const isProviderNameValid = () => {
    return formData.providerName && Object.keys(providerCodeMap).includes(formData.providerName)
  }

  const isProviderTypeValid = () => {
    const type = formData.providerType
    return type && 
           type.length > 0 && 
           type.length <= 15 && 
           /^[A-Za-z\s]+$/.test(type)
  }

  const isProviderCodeValid = () => {
    return formData.providerCode && formData.providerCode.length === 3
  }

  const isDuplicate = () => {
    return providers.some(p => 
      p.providerName === formData.providerName && 
      p.providerCode === formData.providerCode && 
      p.providerType === formData.providerType &&
      (p.collection === 'Airlines' || !p.collection)
    )
  }

  const isFormValid = () => {
    return isProviderNameValid() && 
           isProviderCodeValid() && 
           isProviderTypeValid() && 
           !isDuplicate()
  }

  // 🚀 FORM SUBMISSION
  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (isFormValid()) {
      const uniqueId = Date.now() + Math.floor(Math.random() * 1000)
      
      dispatch(addProvider({
        ...formData,
        id: uniqueId,
        collection: 'Airlines'
      }))
      
      // 🧹 Clear form
      setFormData({ providerName: '', providerCode: '', providerType: '' })

      // 🏠 Redirect after success
      setTimeout(() => {
        dispatch(clearMessage())
        navigate('/')
      }, 2000)
    }
  }

  // 📝 HANDLE INPUT CHANGES
  const handleChange = (e) => {
    const { name, value } = e.target
    
    if (name === "providerName") {
      const code = providerCodeMap[value] || ""
      setFormData(prev => ({
        ...prev,
        providerName: value,
        providerCode: code
      }))
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }
  }

  // 🎨 RENDER THE FORM
  return (
    <div className="container">
      <div className="provider-form">
        <h2>Enter the details for the new airline provider</h2>

        {/* ✅ Success message */}
        {message && (
          <div className="alert alert--success">
            {message.text}
          </div>
        )}

        {/* ❌ Duplicate warning */}
        {isDuplicate() && (
          <div className="alert alert--danger">
            This exact flight already exists!
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* 🏢 AIRLINE SELECTION */}
          <div className="form-group">
            <label>Provider Name *</label>
            <select
              name="providerName"
              value={formData.providerName}
              onChange={handleChange}
            >
              <option value="">-- Select Provider --</option>
              {Object.keys(providerCodeMap).map(name => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </div>

          {/* 🏷️ PROVIDER CODE */}
          <div className="form-group">
            <label>Provider Code</label>
            <input
              type="text"
              name="providerCode"
              value={formData.providerCode}
              readOnly
              style={{
                backgroundColor: '#f9fafb',
                color: '#6b7280',
                cursor: 'not-allowed'
              }}
              placeholder="Auto-generated when you select airline"
            />
          </div>

          {/* ✈️ PROVIDER TYPE */}
          <div className="form-group">
            <label>Provider Type *</label>
            <input
              type="text"
              name="providerType"
              value={formData.providerType}
              onChange={handleChange}
              placeholder="e.g., Domestic, International, Low Cost"
              maxLength="15"
            />
            <small style={{ color: '#6b7280', fontSize: '0.75rem' }}>
              Max 15 characters, letters only ({formData.providerType.length}/15)
            </small>
          </div>

          {/* 🚀 SUBMIT BUTTON */}
          <div className="form-actions">
            <button 
              type="submit" 
              className="btn btn--primary"
              disabled={!isFormValid()}
            >
              Insert Flight
            </button>
          </div>
        </form>

        {/* 🐛 DEBUG INFO */}
        <div style={{ 
          marginTop: '1rem', 
          padding: '0.5rem', 
          backgroundColor: '#f0f8ff', 
          fontSize: '0.8rem',
          border: '1px solid #ccc',
          borderRadius: '4px'
        }}>
          <strong>Form Status:</strong><br />
          Form Ready: {isFormValid() ? '✅ YES' : '❌ NO'}<br />
          Airline: {formData.providerName || '❌ Not selected'}<br />
          Code: {formData.providerCode || '❌ Not generated'}<br />
          Type: {formData.providerType || '❌ Not entered'}<br />
          {isDuplicate() && <span style={{ color: 'red' }}>❌ Duplicate flight!</span>}
        </div>
      </div>
    </div>
  )
}

export default CreateFlight
