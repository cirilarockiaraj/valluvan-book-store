import { createSlice } from "@reduxjs/toolkit";

const bookSlice = createSlice({
  name: "book",
  initialState: {
    books: [],
  },
  reducers: {
    getBooks: (state, action) => {
      state.books = action.payload;
    },
    createBook: (state, action) => {
      state.books = [...state.books, action.payload];
    },
    updateBook: (state, action) => {
      const { id, ...updatedData } = action.payload;
      state.books = state.books.map((book) =>
        book.id === id ? { ...book, ...updatedData } : book,
      );
    },
    deleteBook: (state, action) => {
      state.books = state.books.filter((book) => book.id !== action.payload);
    },
  },
});

export const { getBooks, createBook, updateBook, deleteBook } =
  bookSlice.actions;
export default bookSlice.reducer;
