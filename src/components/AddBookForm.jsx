import { useFormik } from "formik";
import { useState } from "react";
import * as yup from "yup";

const AddBookForm = ({ setOpenForm, addBookDetail }) => {
  const [loading, setLoading] = useState(false);
  const formik = useFormik({
    initialValues: {
      title: "",
      isbn_number: "",
      publication_date: "",
      author_name: "",
      dob: "",
      bio: "",
    },
    validationSchema: yup.object({
      title: yup
        .string()
        .required("Title is required")
        .min(3, "Minimum 3 characters required"),
      isbn_number: yup
        .string()
        .matches(/^[0-9]+$/, 'Must be only digits')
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
      setLoading(true)
      addBookDetail(values)
      formik.resetForm();
      setLoading(false)
      setOpenForm(false);
    },
  });
  return (
    <div className="form-overlay">
      <div className="form">
        <div className="form-header">
          <h2>Add Book</h2>
          <button onClick={() => setOpenForm(false)}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <form onSubmit={formik.handleSubmit} onReset={formik.handleReset}>
          <fieldset>
            <legend>Book Details</legend>
            <input
              type="text"
              {...formik.getFieldProps("title")}
              placeholder="Enter book title"
            />
            {formik.touched.title && formik.errors.title ? (
              <i className="error-lable">{formik.errors.title}</i>
            ) : null}
            <input
              type="text"
              {...formik.getFieldProps("isbn_number")}
              placeholder="Enter ISBN Number"
            />
            {formik.touched.isbn_number && formik.errors.isbn_number ? (
              <i className="error-lable">{formik.errors.isbn_number}</i>
            ) : null}
            <label htmlFor="p_date">
              {" "}
              Publication date
              <br />
              <input
                type="date"
                id="p_date"
                {...formik.getFieldProps("publication_date")}
                placeholder="Enter the publication date"
              />
            </label>
            {formik.touched.publication_date &&
            formik.errors.publication_date ? (
              <i className="error-lable">{formik.errors.publication_date}</i>
            ) : null}
          </fieldset>
          <fieldset>
            <legend>Author Details</legend>
            <input
              type="text"
              {...formik.getFieldProps("author_name")}
              placeholder="Enter author name"
            />
            {formik.touched.author_name && formik.errors.author_name ? (
              <i className="error-lable">{formik.errors.author_name}</i>
            ) : null}
            <label htmlFor="dob">
              {" "}
              Date of birth
              <br />
              <input
                id="dob"
                type="date"
                {...formik.getFieldProps("dob")}
                placeholder="Enter author date of birth"
              />
            </label>
            {formik.touched.dob && formik.errors.dob ? (
              <i className="error-lable">{formik.errors.dob}</i>
            ) : null}
            <textarea
              rows="3"
              {...formik.getFieldProps("bio")}
              placeholder="Enter the biography"
            ></textarea>
            {formik.touched.bio && formik.errors.bio ? (
              <i className="error-lable">{formik.errors.bio}</i>
            ) : null}
          </fieldset>
          <div className="btn-set">
            <button className="submit-btn" type="submit">
              {loading ? "Loading..." : "Submit"}
            </button>
            <button className="reset-btn" type="reset">
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBookForm;
