import "./EmptyState.css";

// A friendly box for "nothing here" or "something went wrong".
// `children` is whatever the parent puts inside (usually a button).
const EmptyState = ({ icon, title, message, children }) => {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{message}</p>
      {children}
    </div>
  );
};

export default EmptyState;