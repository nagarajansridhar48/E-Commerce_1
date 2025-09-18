import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

export const user_register = createAsyncThunk(
    '/auth/register',
    async (formdata, { rejectWithValue }) => {
        try {
            const response = await axios.post('http://localhost:7010/auth/register', formdata, {
                withCredentials: true
            });
            return response.data;
        } catch (err) {
            console.log(err.response.data, "errorrasdd")
            return rejectWithValue(err.response?.data || { message: err.message });
        }
    }
);


export const user_login = createAsyncThunk(
    '/auth/login',
    async (formdata, { rejectWithValue }) => {
        try {
            const response = await axios.post('http://localhost:7010/auth/login', formdata, {
                withCredentials: true
            });
            return response.data;
        } catch (err) {
            console.log(err.response.data, "errorrasdd")
            return rejectWithValue(err.response?.data || { message: err.message });
        }
    }
);


export const user_auth = createAsyncThunk(
    '/auth/user_auth',
    async (_,{ rejectWithValue }) => {
        try {
            const response = await axios.get('http://localhost:7010/auth/authcheck', {
                withCredentials: true,
                'Cache-control': ' no-store , no-cache , must-revalidate , proxy-revalidate',
            });
            return response.data;
        } catch (err) {
            console.log(err.response.data, "errorrasdd")
            return rejectWithValue(err.response?.data || { message: err.message });
        }
    }
);

const initialState = {
    isAuthendicated: false,
    isLoading: false,
    user: null
}

const Auth_Slice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser: (state, action) => { }
    },
    extraReducers: (builder) => {
        builder
            .addCase(user_register.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(user_register.fulfilled, (state) => {
                state.isLoading = false;
                state.user = null;
                state.isAuthendicated = false;
            })
            .addCase(user_register.rejected, (state) => {
                state.isLoading = false;
                state.user = null;
                state.isAuthendicated = false;
            })
            .addCase(user_login.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(user_login.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = !action?.payload?.success ? null : action?.payload?.user;
                state.isAuthendicated = action?.payload?.success ;
            })
            .addCase(user_login.rejected, (state, action) => {
                state.isLoading = false;
                state.user = null;
                state.isAuthendicated = false;
            })
            .addCase(user_auth.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(user_auth.fulfilled, (state,action) => {
                state.isLoading = false;
                state.user =!action?.payload?.success ? null : action?.payload?.user;
                state.isAuthendicated = action?.payload?.success ;
            })
            .addCase(user_auth.rejected, (state) => {
                state.isLoading = false;
                state.user = null;
                state.isAuthendicated = false;
            });
    }
});

export const { setUser } = Auth_Slice.actions;

export default Auth_Slice.reducer;