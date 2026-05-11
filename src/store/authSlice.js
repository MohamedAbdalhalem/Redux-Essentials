import { createSlice } from "@reduxjs/toolkit"

const initialAuthState = {isAuth : false}

export const authSlice = createSlice({
  name:'auth',
  initialState : initialAuthState,
  reducers : {
    signIn(state){
      state.isAuth = true
    },
    signOut(state){
      state.isAuth = false
    }
  }
})

export const authSliceActions = authSlice.actions

export default authSlice.reducer