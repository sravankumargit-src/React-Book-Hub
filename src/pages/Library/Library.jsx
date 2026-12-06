import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import LibraryContext from "../../context/LibraryContext.jsx";
import ToastContext from "../../context/ToastContext.jsx";
import BookCard from "../../components/BookCard/BookCard.jsx";
import EmptyState from "../../components/EmptyState/EmptyState.jsx";
import "./Library.css";

const Library = () => {
  const { savedBooks, removeBook, changeStatus } = useContext(LibraryContext);
  const { showToast } = useContext(ToastContext);

  // Which tab is selected: "all", "want", "reading" or "finished"
  const [activeTab, setActiveTab] = useState("all");

  // How many books have this status?
  const countStatus = (status) => {
    return savedBooks.filter((book) => book.status === status).length;
  };

  // Which books to show for the selected tab
  let shownBooks;
  if (activeTab === "all") {
    shownBooks = savedBooks;
  } else {
    shownBooks = savedBooks.filter((book) => book.status === activeTab);
  }

  const handleRemove = (id) => {
    removeBook(id);
    showToast("Removed from your library");
  };

  // The CSS class of a tab button: add "active" for the selected one
  const tabClass = (tabName) => {
    if (activeTab === tabName) {
      return "tab active";
    }
    return "tab";
  };

  // Decide what to show under the tabs
  let content;
  if (shownBooks.length === 0) {
    content = (
      <EmptyState icon="📖" title="Nothing here yet" message="Open a book and press Add to My Library.">
        <Link to="/browse" className="btn btn-primary">Browse Books</Link>
      </EmptyState>
    );
  } else {
    content = (
      <div className="book-grid">
        {shownBooks.map((book) => (
          <div key={book.id}>
            <BookCard book={book} />

            <div className="library-actions">
              <select value={book.status} onChange={(e) => changeStatus(book.id, e.target.value)}>
                <option value="want">Want to Read</option>
                <option value="reading">Reading</option>
                <option value="finished">Finished</option>
              </select>
              <button className="btn btn-danger" onClick={() => handleRemove(book.id)}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>My Library</h1>
        <p>Track what you want to read, what you are reading and what you finished.</p>
      </div>

      <div className="tabs">
        <button className={tabClass("all")} onClick={() => setActiveTab("all")}>
          All ({savedBooks.length})
        </button>
        <button className={tabClass("want")} onClick={() => setActiveTab("want")}>
          Want to Read ({countStatus("want")})
        </button>
        <button className={tabClass("reading")} onClick={() => setActiveTab("reading")}>
          Reading ({countStatus("reading")})
        </button>
        <button className={tabClass("finished")} onClick={() => setActiveTab("finished")}>
          Finished ({countStatus("finished")})
        </button>
      </div>

      {content}
    </div>
  );
};

export default Library;