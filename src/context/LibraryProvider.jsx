import { useState } from "react";
import LibraryContext from "./LibraryContext.jsx";

const LibraryProvider = ({ children }) => {
  // At start, read the saved books from localStorage (or start with an empty list)
  const [savedBooks, setSavedBooks] = useState(
    JSON.parse(localStorage.getItem("library")) || []
  );

  // Update the screen AND save to localStorage
  const updateLibrary = (newList) => {
    setSavedBooks(newList);
    localStorage.setItem("library", JSON.stringify(newList));
  };

  // Is this book already saved? Returns true or false
  const isSaved = (id) => {
    return savedBooks.some((book) => book.id === id);
  };

  // Find a saved book by id (used to read its status)
  const getSavedBook = (id) => {
    return savedBooks.find((book) => book.id === id);
  };

  // ADD: copy the book, give it the status "want", add it to the list
  const saveBook = (book) => {
    const newBook = { ...book, status: "want" };
    updateLibrary([...savedBooks, newBook]);
  };

  // DELETE: keep every book that has a different id
  const removeBook = (id) => {
    updateLibrary(savedBooks.filter((book) => book.id !== id));
  };

  // UPDATE: change the status of one book
  const changeStatus = (id, newStatus) => {
    const newList = savedBooks.map((book) => {
      if (book.id === id) {
        return { ...book, status: newStatus };
      }
      return book;
    });
    updateLibrary(newList);
  };

  return (
    <LibraryContext.Provider
      value={{ savedBooks, isSaved, getSavedBook, saveBook, removeBook, changeStatus }}
    >
      {children}
    </LibraryContext.Provider>
  );
};

export default LibraryProvider;