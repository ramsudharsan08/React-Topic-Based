import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    name: '',
    role: '',
    isAuthenticated: false
}

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        login (state, action) {
            state.name = action.payload.name
            state.role = action.payload.role
            state.isAuthenticated = true
        }
    }
})

export const { login, logout } = userSlice.actions
export default userSlice.reducer