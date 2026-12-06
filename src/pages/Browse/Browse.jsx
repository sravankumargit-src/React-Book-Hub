import { useState, useEffect } from "react";
import BookCard from "../../components/BookCard/BookCard.jsx";
import Loader from "../../components/Loader/Loader.jsx";
import EmptyState from "../../components/EmptyState/EmptyState.jsx";
import "./Browse.css";

const Browse = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // What the user typed and selected
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");

  // Fetch all books once when the page opens
  useEffect(() => {
    const loadBooks = async () => {
      try {
        const response = await fetch("/books.json");
        if (!response.ok) {
          throw new Error("Bad response");
        }
        const data = await response.json();
        setBooks(data);
      } catch (err) {
        setError("Could not load books. Please try again.");
      }
      setLoading(false);
    };

    loadBooks();
  }, []);

  // Keep only the books that match the search text AND the genre
  const shownBooks = books.filter((book) => {
    const text = search.toLowerCase();
    const matchesTitle = book.title.toLowerCase().includes(text);
    const matchesAuthor = book.author.toLowerCase().includes(text);
    const matchesGenre = genre === "" || book.genre === genre;
    return (matchesTitle || matchesAuthor) && matchesGenre;
  });

  const clearFilters = () => {
    setSearch("");
    setGenre("");
  };

  // Decide what to show: loading, error, no results, or the books
  let content;
  if (loading) {
    content = <Loader text="Loading books..." />;
  } else if (error) {
    content = (
      <EmptyState icon="⚠️" title="Something went wrong" message={error}>
        <button className="btn btn-primary" onClick={() => window.location.reload()}>
          Try again
        </button>
      </EmptyState>
    );
  } else if (shownBooks.length === 0) {
    content = (
      <EmptyState icon="🔍" title="No books found" message="Try a different search or genre.">
        <button className="btn btn-outline" onClick={clearFilters}>
          Clear filters
        </button>
      </EmptyState>
    );
  } else {
    content = (
      <div>
        <p className="results-count">{shownBooks.length} books found</p>
        <div className="book-grid">
          {shownBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Browse Books</h1>
        <p>Search by title or author, or pick a genre.</p>
      </div>

      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="">All genres</option>
          <option value="Fiction">Fiction</option>
          <option value="Fantasy">Fantasy</option>
          <option value="Science Fiction">Science Fiction</option>
          <option value="Mystery">Mystery</option>
          <option value="Romance">Romance</option>
          <option value="History">History</option>
          <option value="Self-Help">Self-Help</option>
        </select>
      </div>

      {content}
    </div>
  );
};

export default Browse;