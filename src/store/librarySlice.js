import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedGenre: 'Todos'
};

const librarySlice = createSlice({
  name: 'library',
  initialState,
  reducers: {
    setSelectedGenre(state, action) {
      state.selectedGenre = action.payload;
    }
  }
});

export const { setSelectedGenre } = librarySlice.actions;
export default librarySlice.reducer;