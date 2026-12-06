import { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import AuthContext from "../../context/AuthContext.jsx";
import LibraryContext from "../../context/LibraryContext.jsx";
import ToastContext from "../../context/ToastContext.jsx";
import Loader from "../../components/Loader/Loader.jsx";
import EmptyState from "../../components/EmptyState/EmptyState.jsx";
import "./BookDetails.css";

const BookDetails = () => {
  const { id } = useParams(); // the id from the URL: /books/5 gives "5"
  const { user } = useContext(AuthContext);
  const { isSaved, getSavedBook, saveBook, removeBook, changeStatus } = useContext(LibraryContext);
  const { showToast } = useContext(ToastContext);

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all books, then pick the one with this id
  useEffect(() => {
    const loadBook = async () => {
      try {
        const response = await fetch("/books.json");
        if (!response.ok) {
          throw new Error("Bad response");
        }
        const data = await response.json();
        const foundBook = data.find((oneBook) => oneBook.id === id);

        if (foundBook) {
          setBook(foundBook);
        } else {
          setError("This book does not exist.");
        }
      } catch (err) {
        setError("Could not load the book. Please try again.");
      }
      setLoading(false);
    };

    loadBook();
  }, [id]);

  // Loading and error screens
  if (loading) {
    return <Loader text="Loading book..." />;
  }

  if (error) {
    return (
      <div className="container section">
        <EmptyState icon="⚠️" title="Something went wrong" message={error}>
          <Link to="/browse" className="btn btn-primary">Back to Browse</Link>
        </EmptyState>
      </div>
    );
  }

  // Button handlers
  const handleSave = () => {
    saveBook(book);
    showToast("Added to your library");
  };

  const handleRemove = () => {
    removeBook(book.id);
    showToast("Removed from your library");
  };

  const handleStatusChange = (e) => {
    changeStatus(book.id, e.target.value);
    showToast("Status updated");
  };

  // Cover: real image or a coloured box
  let cover;
  if (book.cover) {
    cover = <img className="cover-img" src={book.cover} alt={book.title} />;
  } else {
    cover = (
      <div className="cover-box">
        <span>{book.genre}</span>
        <h3>{book.title}</h3>
        <span>{book.author}</span>
      </div>
    );
  }

  // Decide which buttons to show (3 cases)
  let actions;
  if (!user) {
    // Case 1: not logged in
    actions = (
      <Link to="/login" className="btn btn-primary">Log in to save this book</Link>
    );
  } else if (!isSaved(book.id)) {
    // Case 2: logged in, book not saved yet
    actions = (
      <button className="btn btn-primary" onClick={handleSave}>
        + Add to My Library
      </button>
    );
  } else {
    // Case 3: logged in and the book is saved
    const savedBook = getSavedBook(book.id);
    actions = (
      <div>
        <div className="form-group status-box">
          <label>Reading status</label>
          <select value={savedBook.status} onChange={handleStatusChange}>
            <option value="want">Want to Read</option>
            <option value="reading">Reading</option>
            <option value="finished">Finished</option>
          </select>
        </div>
        <div className="details-buttons">
          <Link to="/library" className="btn btn-outline">Go to My Library</Link>
          <button className="btn btn-danger" onClick={handleRemove}>
            Remove from library
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container section">
      <div className="details">
        <div className="details-cover">{cover}</div>

        <div>
          <span className="genre-tag">{book.genre}</span>
          <h1>{book.title}</h1>
          <p className="details-author">by {book.author} · {book.year}</p>
          <p>⭐ {book.rating}</p>
          <p className="details-description">{book.description}</p>
          {actions}
        </div>
      </div>
    </div>
  );
};

export default BookDetails;