import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type FavoritesState = {
  bookIds: string[];
};

const initialState: FavoritesState = {
  bookIds: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<string>) {
      const bookId = action.payload;
      const index = state.bookIds.indexOf(bookId);
      if (index >= 0) {
        state.bookIds.splice(index, 1);
      } else {
        state.bookIds.push(bookId);
      }
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export const favoritesReducer = favoritesSlice.reducer;

export const selectFavoriteIds = (state: { favorites: FavoritesState }) => state.favorites.bookIds;
export const selectIsFavorite = (bookId: string) => (state: { favorites: FavoritesState }) =>
  state.favorites.bookIds.includes(bookId);
