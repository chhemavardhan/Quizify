import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="not-found">
    <div className="not-found-card glass">
      <h1>404</h1>
      <h2>Page not found</h2>
      <p>The page you are looking for does not exist or was moved.</p>
      <Link to="/" className="btn btn-primary btn-lg">Back to Home</Link>
    </div>
  </div>
);

export default NotFound;
