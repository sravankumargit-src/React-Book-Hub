import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import ToastProvider from "./context/ToastProvider.jsx";
import AuthProvider from "./context/AuthProvider.jsx";
import LibraryProvider from "./context/LibraryProvider.jsx";
import "./index.css";

// Everything inside <App /> can use the router and the 3 contexts.
ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ToastProvider>
      <AuthProvider>
        <LibraryProvider>
          <App />
        </LibraryProvider>
      </AuthProvider>
    </ToastProvider>
  </BrowserRouter>
);