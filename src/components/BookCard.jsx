import { useFormik } from "formik";
import React, { useState } from "react";
import toast from "react-hot-toast";
import * as yup from "yup";

const BookCard = ({book, deleteBookDetail, updateBookDetail}) => {
  const [edit, setEdit] = useState(false);

  const formik = useFormik({
    initialValues: {
      title: book?.title,
      isbn_number: book.isbn_number,
      publication_date: book.publication_date,
      author_name: book.author_name,
      dob: book.dob,
      bio: book.bio,
    },
    validationSchema: yup.object({
      title: yup
        .string()
        .required("Title is required")
        .min(3, "Minimum 3 characters required"),
      isbn_number: yup
        .string()
        .matches(/^[0-9]+$/, "Must be only digits")
        .required("ISBN Number is required")
        .min(6, "Minimum 6 numbers required")
        .max(10, "should not exceed 10 numbers"),
      publication_date: yup.date().required("Publication date is required"),
      author_name: yup
        .string()
        .required("Author name is required")
        .min(3, "Minimum 3 characters required"),
      dob: yup.date().required("Date of birth is required"),
      bio: yup
        .string()
        .required("Biography is required")
        .min(6, "Minimum 6 characters required"),
    }),
    onSubmit: (values) => {
      setEdit(false);
      updateBookDetail(book.id, values);
    },
  });

  return (
    <div className="card">
      <form onSubmit={formik.handleSubmit} onReset={formik.handleReset}>
        <div className="card-head">
          {edit ? (
            <div className="field-set">
              <label>Book title</label>
              <div className="icon">
                <i className="fa-solid fa-book-bookmark"></i>
              </div>
              <input type="text" {...formik.getFieldProps("title")} />
            </div>
          ) : (
            <h2>{book.title}</h2>
          )}
          <div className="card-btn">
            {edit ? (
              <button key="submit" className="submit-btn" type="submit">
                <i className="fa-solid fa-check"></i>
              </button>
            ) : (
              <button key="edit" type="button" className="edit-btn" onClick={() => setEdit(!edit)}>
                <i className="fa-regular fa-pen-to-square"></i>
              </button>
            )}
            <button key="delete" type="button" className="delete-btn" onClick={()=>deleteBookDetail(book.id)}>
              <i className="fa-regular fa-trash-can"></i>
            </button>
          </div>
        </div>
        {formik.touched.title && formik.errors.title ? (
          <i className="error-lable">{formik.errors.title}</i>
        ) : null}
        <div className="field-set">
          <label>ISBN Number</label>
          <div className="icon">
            <i className="fa-solid fa-list-ol"></i>
          </div>
          {edit ? (
            <input type="text" {...formik.getFieldProps("isbn_number")} />
          ) : (
            <span className="field-value">{book.isbn_number}</span>
          )}
        </div>
        {formik.touched.isbn_number && formik.errors.isbn_number ? (
          <i className="error-lable">{formik.errors.isbn_number}</i>
        ) : null}
        <div className="field-set">
          <label>Publication date</label>
          <div className="icon">
            <i className="fa-solid fa-calendar-days"></i>
          </div>
          <div className="field">
            {edit ? (
              <input
                type="date"
                {...formik.getFieldProps("publication_date")}
              />
            ) : (
              <span className="field-value">{book.publication_date}</span>
            )}
          </div>
        </div>
        {formik.touched.publication_date && formik.errors.publication_date ? (
          <i className="error-lable">{formik.errors.publication_date}</i>
        ) : null}
        {edit && (
          <>
            <div className="field-set">
              <label>Author name</label>
              <div className="icon">
                <i className="fa-solid fa-user-tie"></i>
              </div>
              <div className="field">
                <input type="text" {...formik.getFieldProps("author_name")} />
              </div>
            </div>
            {formik.touched.author_name && formik.errors.author_name ? (
              <i className="error-lable">{formik.errors.author_name}</i>
            ) : null}
            <div className="field-set">
              <label>Author's date of birth</label>
              <div className="icon">
                <i className="fa-solid fa-calendar-days"></i>
              </div>
              <div className="field">
                <input type="date" {...formik.getFieldProps("dob")} />
              </div>
            </div>
            {formik.touched.dob && formik.errors.dob ? (
              <i className="error-lable">{formik.errors.dob}</i>
            ) : null}
            <div className="field-set">
              <label>Biography</label>
              <div className="icon">
                <i className="fa-solid fa-book-open-reader"></i>
              </div>
              <div className="field">
                <textarea {...formik.getFieldProps("bio")}></textarea>
              </div>
            </div>
            {formik.touched.bio && formik.errors.bio ? (
              <i className="error-lable">{formik.errors.bio}</i>
            ) : null}
          </>
        )}
      </form>
    </div>
  );
};

export default BookCard;
