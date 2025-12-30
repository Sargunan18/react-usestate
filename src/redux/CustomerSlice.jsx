import { createSlice } from "@reduxjs/toolkit";
let initialState=[];
let CustomerSlice=createSlice({
    name:"customer",
    initialState,
    reducers:{
        addCustomer(state,action){
            state.push(action.payload)
        }
    }
})
export let {addCustomer}=CustomerSlice.actions
export default  CustomerSlice.reducer
