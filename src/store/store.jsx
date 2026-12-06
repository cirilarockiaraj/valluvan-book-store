import { configureStore } from "@reduxjs/toolkit";
import booksReducer from '../slices/BookSlice'

export const bookStore = configureStore({
    reducer:{
        books: booksReducer
    }
})