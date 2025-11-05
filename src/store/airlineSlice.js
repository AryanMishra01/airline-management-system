// 🔧 REDUX TOOLKIT IMPORT - Modern way to manage global state
import { createSlice } from '@reduxjs/toolkit'

// 📝 INITIAL DATA - Starting flights when app loads for first time
// You can add sample flights here or leave empty []
const initialProviders = [
  // 📄 Example flight record structure:
  // {
  //   id: 1,                    // Unique identifier
  //   providerName: "INDIGO",   // Airline name (INDIGO, JET AIRWAYS, etc.)
  //   providerCode: "6E-",      // 3-character airline code
  //   providerType: "Domestic", // Flight type (Domestic/International/etc.)
  //   collection: "Airlines"    // Data category (always "Airlines" for us)
  // }
]

// 🔄 LOAD SAVED DATA - Get flights from browser storage or use initial data
const getInitialState = () => {
  // 💾 Try to load previously saved flights from browser
  const savedFlights = localStorage.getItem('airlineProviders')
  
  return {
    // 📋 All flight records - either loaded from storage or initial empty array
    providers: savedFlights ? JSON.parse(savedFlights) : initialProviders,
    
    // 💬 Success/error messages to show user (like "Flight created successfully!")
    message: null,
    
    // 🔍 Future features can be added here:
    // searchQuery: '',     // For searching flights
    // statusFilter: 'all', // For filtering by status
    // loading: false,      // For loading indicators
  }
}

// 🏪 REDUX STORE SLICE - Contains all our flight data and actions
export const airlineSlice = createSlice({
  name: 'airlines',              // Name of this slice
  initialState: getInitialState(), // Starting state when app loads
  
  // 🎯 REDUCERS - Functions that modify our flight data
  reducers: {
    
    // ➕ ADD NEW FLIGHT - When user creates a flight
    addProvider: (state, action) => {
      // 🆔 Create new flight with unique ID (using current timestamp)
      const newFlight = { 
        ...action.payload,        // All the form data user entered
        id: Date.now()           // Unique ID based on current time
      }
      
      // 📝 Add to our list of flights
      state.providers.push(newFlight)
      
      // 💾 Save to browser storage so data persists after refresh
      localStorage.setItem('airlineProviders', JSON.stringify(state.providers))
      
      // ✅ Set success message to show user
      state.message = { 
        type: 'success', 
        text: 'Airline provider added successfully!' 
      }
    },

    // ✏️ UPDATE EXISTING FLIGHT - When user modifies a flight
    updateProvider: (state, action) => {
      // 🔍 Find which flight to update (by matching ID)
      const flightIndex = state.providers.findIndex(flight => 
        flight.id === action.payload.id
      )
      
      // ✅ If flight found, replace it with updated data
      if (flightIndex !== -1) {
        state.providers[flightIndex] = action.payload
        
        // 💾 Save updated list to browser storage
        localStorage.setItem('airlineProviders', JSON.stringify(state.providers))
        
        // ✅ Set success message
        state.message = { 
          type: 'success', 
          text: 'Airline provider updated successfully!' 
        }
      }
    },

    // 🗑️ DELETE FLIGHT - When user removes a flight
    deleteProvider: (state, action) => {
      // 🔍 Remove flight with matching ID from list
      state.providers = state.providers.filter(flight => 
        flight.id !== action.payload  // action.payload is just the ID to delete
      )
      
      // 💾 Save updated list to browser storage
      localStorage.setItem('airlineProviders', JSON.stringify(state.providers))
      
      // ✅ Set success message
      state.message = { 
        type: 'success', 
        text: 'Airline provider deleted successfully!' 
      }
    },

    // 🧹 CLEAR SUCCESS MESSAGE - Remove message from screen
    clearMessage: (state) => {
      state.message = null
    }

    // 🚀 FUTURE ACTIONS - You can add more features here:
    // setSearchQuery: (state, action) => { state.searchQuery = action.payload },
    // setStatusFilter: (state, action) => { state.statusFilter = action.payload },
    // setLoading: (state, action) => { state.loading = action.payload }
  }
})

// 📤 EXPORT ACTIONS - So components can use these functions
export const {
  addProvider,     // For CreateFlight.jsx
  updateProvider,  // For ModifyFlight.jsx  
  deleteProvider,  // For DeleteFlight.jsx
  clearMessage     // For all components to clear messages
} = airlineSlice.actions

// 📤 EXPORT REDUCER - So Redux store can use this slice
export default airlineSlice.reducer
