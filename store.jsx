import { configureStore, createSlice } from '@reduxjs/toolkit';

const stopWatchSlice =createSlice({
    name: 'stopwatch',
    initialState: {time:0, running: false},
    reducers:{
        start: (state) =>{ state.running=true},
        stop: (state) => {state.running=false },
        reset: (state) =>{state.time =0; state.running=false} ,
        tick: (state)=>{
            if(state.running) state.time += 1
        },
    }
    
})

export const {start, stop ,reset, tick} =stopWatchSlice.actions

const store =configureStore({
    reducer:{
    stopwatch: stopWatchSlice.reducer
    }
})

export default store