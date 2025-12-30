import { configureStore } from "@reduxjs/toolkit";
import CustomerSlice from  './CustomerSlice';

export let store=configureStore({
    reducer:{
        customer:CustomerSlice
    }
})