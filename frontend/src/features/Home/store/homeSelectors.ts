import {type RootState} from '../../../app/store.ts';

export const selectItems = (state: RootState) => state.links.items;

export const selectIsLoading = (state: RootState) => state.links.isLoading;