import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, useRoutes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProductProvider } from './context/ProductContext';
import { routes } from './router/routes';

function AppRouter() {
  const element = useRoutes(routes);
  return element;
}

const rootEl = document.getElementById('root');
if (rootEl) {
  const root = ReactDOM.createRoot(rootEl);
  root.render(
    <React.StrictMode>
      <BrowserRouter>
        <AuthProvider>
          <ProductProvider>
            <AppRouter />
          </ProductProvider>
        </AuthProvider>
      </BrowserRouter>
    </React.StrictMode>,
  );
}
