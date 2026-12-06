# Valluvan Book Store

Valluvan Book Store is a responsive book management application developed using React. It allows users to view, add, update, and delete book details. The application uses Redux for state management, Axios for API communication, and MockAPI for persistent data storage.

## Features

- **View Books** – Display all available books in a responsive card layout.
- **Add Books** – Add new books along with author details.
- **Update Books** – Edit existing book and author details directly from the book card.
- **Delete Books** – Remove books with a confirmation popup.
- **Form Validation** – Validate user inputs using Formik and Yup.
- **Toast Notifications** – Display success and error notifications using React Hot Toast.
- **State Management** – Manage application state using Redux Toolkit.
- **Persistent Storage** – Store and retrieve book details using MockAPI.
- **Responsive Design** – Supports desktop, tablet, and mobile devices.
- **Glassmorphism UI** – Modern card design with transparent backgrounds and blur effects.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Redux Toolkit | Global state management |
| React Redux | Connecting React with Redux |
| Axios | REST API communication |
| MockAPI | Data storage and REST API |
| Formik | Form handling |
| Yup | Form validation |
| React Hot Toast | Notifications |
| React Context API | Reusable confirmation dialog |
| Font Awesome | Icons |
| CSS3 | Styling and responsive design |

## Book Details

Each book contains the following information:

**Book Information**
- Book Title
- ISBN Number
- Publication Date

**Author Information**
- Author Name
- Date of Birth
- Biography

## CRUD Operations

| Operation | HTTP Method | Description |
|---|---|---|
| Create | POST | Add a new book |
| Read | GET | Retrieve all books |
| Update | PUT | Update existing book details |
| Delete | DELETE | Remove a book |

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/cirilarockiaraj/valluvan-book-store
```

### 2. Navigate to the project directory

```bash
cd valluvan-book-store
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure MockAPI

Create a resource named `book` in [MockAPI](https://mockapi.io/) and configure the API base URL in the Axios configuration or development proxy.

### 5. Run the application

```bash
npm run dev
```

### 6. Build for production

```bash
npm run build
```

## Application Workflow

```text
User Interface (React)
        ↓
Formik & Yup Validation
        ↓
Axios API Requests
        ↓
MockAPI Data Storage
        ↓
Redux State Management
        ↓
UI Update & Toast Notification
```

## Learning Outcomes

- Implementing CRUD operations in React.
- Managing global state using Redux Toolkit.
- Integrating REST APIs using Axios.
- Handling forms and validation using Formik and Yup.
- Creating reusable components using React Context API.
- Handling asynchronous API requests and errors.
- Building responsive user interfaces using CSS.

## Future Enhancements

- Book search and filtering.
- Book categories and sorting.
- Book cover image upload.
- User authentication and authorization.
- Pagination.
- Dark and light theme support.

## Author

**Ciril Arockiaraj**  
Software Developer | Full Stack Developer

- LinkedIn: [ciril-arockiaraj-s](https://www.linkedin.com/in/ciril-arockiaraj-s/)
- GitHub: [cirilarockiaraj](https://github.com/cirilarockiaraj)

---
