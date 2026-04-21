import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="not-found-page">
      <header>
        <h1>Oops! Page Not Found</h1>
        <p>The page you requested can't be found.</p>
      </header>
      <div className="not-found-footer">
        <Link to="/" className="btn primary">
          Go Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
