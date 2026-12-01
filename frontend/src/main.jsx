//import modules
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import Dashboard from './components/Dashboard.jsx';
import Favourites from './components/Favourites.jsx';
import { FavsProvider } from './contexts/FavsContext.jsx';
import { SearchProvider } from './contexts/SearchContext.jsx';
import { EmptySearchProvider } from './contexts/EmptySearchContext.jsx';

//create router
const router = createBrowserRouter([
  {
    path: '/',
    element: <Dashboard />
  },
  {
    path: '/favs',
    element: <Favourites />
  }
]);

//render document
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EmptySearchProvider>
      <SearchProvider>
        <FavsProvider>
          <RouterProvider router={router} />
        </FavsProvider>
      </SearchProvider>
    </EmptySearchProvider>
  </StrictMode>,
);
