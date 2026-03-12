import {createAsyncThunk} from '@reduxjs/toolkit';
import axiosAPI from '../../../axiosAPI.ts';
import type {Link} from '../../../types';

export const fetchAddLink = createAsyncThunk<Link, string>('/links/fetchAddLink',
    async (url) => {
    const response = await axiosAPI.post<Link>('links', { url });
    return response.data;
});