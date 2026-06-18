import { Link } from 'react-router-dom';
import { Button } from '../components/Button';

export function NotFoundPage() {
  return (
    <>
      <div className="page-banner">
        <div className="page-banner-inner text-center">
          <h1 className="page-banner-title">404</h1>
          <p className="page-banner-sub">The page you requested was not found.</p>
        </div>
      </div>
      <div className="flex justify-center py-16">
        <Link to="/"><Button>Go Home</Button></Link>
      </div>
    </>
  );
}

