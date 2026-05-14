import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: "user",
    initialState: {
        isAuthenticated: false,
        username: ''
    },
    reducers: {
        login : (state, action) => {
            state.isAuthenticated = true;
            state.username = action.payload;
        },
        logout : (state) => {
            state.isAuthenticated = false;
            state.username = '';
        }
    }
})

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;