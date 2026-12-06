import { Link } from "react-router-dom";
import EmptyState from "../../components/EmptyState/EmptyState.jsx";

// Shown for any URL that does not match a route (for example /abc)
const NotFound = () => {
  return (
    <div className="container section">
      <EmptyState icon="🧭" title="404: Page not found" message="This page does not exist.">
        <Link to="/" className="btn btn-primary">Go Home</Link>
      </EmptyState>
    </div>
  );
};

export default NotFound;