import { Link } from "react-router-dom";
import "./BookCard.css";

// Shows one book. The parent gives us the `book` as a prop.
const BookCard = ({ book }) => {
  // If the book has a cover image use it, otherwise show a coloured box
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

  return (
    <Link to={"/books/" + book.id} className="book-card">
      {cover}
      <div className="book-info">
        <h4>{book.title}</h4>
        <p className="book-author">{book.author}</p>
        <p>⭐ {book.rating}</p>
      </div>
    </Link>
  );
};

export default BookCard;