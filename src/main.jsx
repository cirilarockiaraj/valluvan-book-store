import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import axios from "axios";
import { Provider } from "react-redux";
import { bookStore } from "./store/store.jsx";
import { ConfirmProvider } from "./components/Confirm.jsx";

axios.defaults.baseURL =
  "https://6aee997da677fe0fc14ff607.mockapi.io/api/v1";
createRoot(document.getElementById("root")).render(
  <Provider store={bookStore}>
    <ConfirmProvider>
    <StrictMode>
      <App />
    </StrictMode>
    </ConfirmProvider>
  </Provider>,
);
