import { createSlice , configureStore } from '@reduxjs/toolkit'
import counterSlice  from './counterSlice'
import authSlice from './authSlice'




const store = configureStore({
  reducer : {
    counterSlice : counterSlice,
    authSlice : authSlice
  }
})

export default store