import type {Link} from '../../../types';
import {createSlice} from '@reduxjs/toolkit';
import {fetchAddLink} from './homeThunks.ts';

interface HomeState {
    items: Link | null;
    isLoading: boolean;
}

export const initialState: HomeState = {
    items: null,
    isLoading: false,
};

export const homeSlice = createSlice({
    name: 'links',
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder.addCase(fetchAddLink.pending, (state) => {
           state.isLoading = true;
        });
         builder.addCase(fetchAddLink.fulfilled, (state, action) => {
           state.isLoading = false;
           state.items = action.payload;
        });
          builder.addCase(fetchAddLink.rejected, (state) => {
           state.isLoading = false;
        });
    }
});


export const homeReducer = homeSlice.reducer;

