// 🔧 REDUX TOOLKIT IMPORT - Modern Redux store configuration
import { configureStore } from '@reduxjs/toolkit'

// 📊 AIRLINE SLICE IMPORT - Our flight data management logic
import airlineReducer from './airlineSlice'

// 🏪 REDUX STORE CONFIGURATION - The central data hub for our entire app
export const store = configureStore({
  
  // 📋 REDUCERS - Connect our data slices to the store
  reducer: {
    
    // ✈️ AIRLINES STATE - All flight data and operations
    // This makes flight data available as: state.airlines.providers, state.airlines.message
    airlines: airlineReducer
    
    // 🚀 FUTURE SLICES - You can add more data slices here:
    // users: userReducer,        // For user management
    // bookings: bookingReducer,  // For flight bookings  
    // settings: settingsReducer, // For app settings
  }
  
  // 🔧 STORE CONFIGURATION OPTIONS (automatically handled by Redux Toolkit):
  // - middleware: Includes Redux DevTools + Thunk for async actions
  // - devTools: Automatically enabled in development mode
  // - preloadedState: Can be set if you want to load initial data
})

// 📝 TYPESCRIPT TYPES (if using TypeScript, uncomment these):
// export type RootState = ReturnType<typeof store.getState>
// export type AppDispatch = typeof
