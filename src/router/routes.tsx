import { Navigate } from 'react-router';
import App from '../App';
import ProductsList from '../components/ProductsList';
import { useAuth } from '../context/AuthContext';
import Login from '../pages/Login';
import type { TProtectedRoute } from '../types/Router';
import { appPaths } from './constants';

export const ProtectedRoute: React.FC<TProtectedRoute> = ({ children }) => {
  const authenticated = useAuth().isLoggedIn;
  return authenticated ? (
    <>{children}</>
  ) : (
    <Navigate to={appPaths.auth} replace />
  );
};

export const routes = [
  { path: appPaths.auth, element: <Login /> },
  {
    path: appPaths.root,
    element: (
      <ProtectedRoute>
        <App />
      </ProtectedRoute>
    ),
    children: [
      {
        path: appPaths.products,
        element: <ProductsList />,
      },
    ],
  },
];
