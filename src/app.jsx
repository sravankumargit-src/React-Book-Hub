import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Toast from "./components/Toast/Toast.jsx";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.jsx";
import Home from "./pages/Home/Home.jsx";
import Browse from "./pages/Browse/Browse.jsx";
import BookDetails from "./pages/BookDetails/BookDetails.jsx";
import Library from "./pages/Library/Library.jsx";
import Login from "./pages/Login/Login.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";
import "./App.css";

// The list of pages. Each URL shows one page.
const App = () => {
  return (
    <div className="app">
      <Navbar />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/books/:id" element={<BookDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/contact" element={<Contact />} />

          {/* Protected: only logged-in users can open the Library */}
          <Route
            path="/library"
            element={
              <ProtectedRoute>
                <Library />
              </ProtectedRoute>
            }
          />

          {/* "*" matches any other URL */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
      <Toast />
    </div>
  );
};

export default App;