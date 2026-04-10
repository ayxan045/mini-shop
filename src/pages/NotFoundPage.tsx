import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => (
  <div className="container-main py-32 text-center">
    <p className="text-accent text-sm uppercase tracking-widest mb-4">404</p>
    <h1 className="text-5xl font-display mb-4">Page Not Found</h1>
    <p className="text-gray-400 mb-8">The page you're looking for doesn't exist.</p>
    <Link to="/" className="btn-primary inline-block">Back to Home</Link>
  </div>
);

export default NotFoundPage;
