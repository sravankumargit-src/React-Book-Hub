import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import ToastContext from "../../context/ToastContext.jsx";
import BookCard from "../../components/BookCard/BookCard.jsx";
import Loader from "../../components/Loader/Loader.jsx";
import EmptyState from "../../components/EmptyState/EmptyState.jsx";
import "./Home.css";

const Home = () => {
  const { showToast } = useContext(ToastContext);

  // The 3 states every fetch needs: the data, loading, error
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Newsletter form
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  // Runs ONE time when the page opens: fetch the books from our URL
  useEffect(() => {
    const loadBooks = async () => {
      try {
        const response = await fetch("/books.json");
        if (!response.ok) {
          throw new Error("Bad response");
        }
        const data = await response.json();
        setBooks(data.slice(0, 4)); // keep only the first 4 books
      } catch (err) {
        setError("Could not load books. Please try again.");
      }
      setLoading(false);
    };

    loadBooks();
  }, []);

  const handleNewsletter = (e) => {
    e.preventDefault(); // stop the page from reloading

    if (!email.includes("@")) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    setEmailError("");
    setEmail("");
    showToast("Thanks for subscribing!");
  };

  // Decide what to show in the "Featured" section
  let featured;
  if (loading) {
    featured = <Loader text="Loading books..." />;
  } else if (error) {
    featured = (
      <EmptyState icon="⚠️" title="Something went wrong" message={error}>
        <button className="btn btn-primary" onClick={() => window.location.reload()}>
          Reload page
        </button>
      </EmptyState>
    );
  } else {
    featured = (
      <div className="book-grid">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    );
  }

  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <h1>Find your next <span>great read</span></h1>
          <p>Browse books, track your reading and build your personal library.</p>
          <Link to="/browse" className="btn btn-primary">Browse Books</Link>
        </div>
      </section>

      {/* FEATURED BOOKS */}
      <section className="container section">
        <h2>Featured books</h2>
        {featured}
      </section>

      {/* NEWSLETTER */}
      <section className="container section">
        <div className="newsletter">
          <h2>Get book recommendations</h2>
          <p>Join our newsletter, no spam, just good books.</p>

          <form className="newsletter-form" onSubmit={handleNewsletter}>
            <input
              type="text"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>

          {emailError && <p className="newsletter-error">{emailError}</p>}
        </div>
      </section>
    </div>
  );
};

export default Home;