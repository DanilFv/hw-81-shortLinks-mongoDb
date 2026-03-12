import {configureStore} from '@reduxjs/toolkit';
import {homeReducer} from '../features/Home/store/homeSlice.ts';

const store = configureStore({
    reducer: {
        links: homeReducer,
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;