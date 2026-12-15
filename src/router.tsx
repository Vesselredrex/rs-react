import { createBrowserRouter } from 'react-router';
import { RootLayout } from './layouts/RootLayout';
import { CatalogPage } from './pages/CatalogPage';
import { CatalogError } from './pages/CatalogError';
import { catalogLoader } from './pages/catalogLoader';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const routes = [
  {
    path: '/',
    element: <RootLayout />,
    hydrateFallbackElement: <p>Loading...</p>,
    children: [
      {
        index: true,
        element: <CatalogPage />,
        loader: catalogLoader,
        errorElement: <CatalogError />,
      },
      { path: 'about', element: <AboutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
