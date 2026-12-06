import "./Loader.css";

// A spinning circle with a text. Shown while data is loading.
const Loader = ({ text }) => {
  return (
    <div className="loader">
      <div className="spinner"></div>
      <p>{text}</p>
    </div>
  );
};

export default Loader;