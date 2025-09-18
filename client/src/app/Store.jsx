import { configureStore } from "@reduxjs/toolkit";
import authSlice from './slices/Auth_Slice';

const Store = configureStore({
    reducer:{
        auth:authSlice,
    }
});

export default Store;