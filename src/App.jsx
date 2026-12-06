import { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import AddBookForm from "./components/AddBookForm";
import BookCard from "./components/BookCard";
import toast, { Toaster } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import {
  createBook,
  deleteBook,
  getBooks,
  updateBook,
} from "./slices/BookSlice";
import { useConfirm } from "./components/Confirm";

function App() {
  const [openForm, setOpenForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const books = useSelector((state) => state.books.books);
  const dispatch = useDispatch();
  const confirm = useConfirm();

  const getBookDetails = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/book");
      const data = res.data;
      dispatch(getBooks(data));
    } catch (error) {
      console.error(error);
      toast.error("Failed to retrieve book details!!!");
    } finally{
      setLoading(false)
    }
  };

  const addBookDetail = async (form_data) => {
    try {
      setLoading(true);
      const res = await axios.post("/book", form_data);
      const data = res.data;
      dispatch(createBook(data));
      toast.success("Book detail added successfully...");
    } catch (error) {
      console.error(error);
      toast.error("Failed to add the book details!!!");
    } finally{
      setLoading(false);
    }
  };

  const deleteBookDetail = async (id) => {
    try {
      const result = await confirm(
        "Are you sure you want to delete this book?",
      );
      if (!result) return;
      setLoading(true);
      await axios.delete(`/book/${id}`);
      dispatch(deleteBook(id));
      toast.success("Book deleted successfully...");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete the book!!!");
    } finally{
      setLoading(false);
    }
  };

  const updateBookDetail = async (id, form_data) => {
    try {
      console.log(id);
      setLoading(true);
      dispatch(updateBook({ id: id, data: form_data }));
      const res = await axios.put(`/book/${id}`, form_data);
      const data = res.data;
      console.log(data);
      toast.success("Book detail updated successfully...");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update the book details!!!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getBookDetails();
  }, []);

  return (
    <div className="container">
      {loading && (
        <div className="loading-overlay">
          <span className="loader"></span>
        </div>
      )}
      {openForm && (
        <AddBookForm setOpenForm={setOpenForm} addBookDetail={addBookDetail} />
      )}
      <Header setOpenForm={setOpenForm} />
      <div className="contents">
        {books.length>0 ? (
          books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              deleteBookDetail={deleteBookDetail}
              updateBookDetail={updateBookDetail}
            />
          ))
        ) : (
          <h3 className="message"><i>Details not available</i></h3>
        )}
      </div>
      <Toaster position="top-right" reverseOrder={false} />
    </div>
  );
}

export default App;
