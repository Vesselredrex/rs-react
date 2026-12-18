import { createBrowserRouter } from 'react-router';
import { RootLayout } from './layouts/RootLayout';
import { CatalogPage } from './pages/CatalogPage';
import { CatalogError } from './pages/CatalogError';
import { catalogLoader } from './pages/catalogLoader';
import { shouldRevalidateList } from './pages/shouldRevalidateList';
import { DetailsPanel } from './pages/DetailsPanel';
import { DetailsError } from './pages/DetailsError';
import { detailsLoader } from './pages/detailsLoader';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const routes = [
  {
    path: '/',
    element: <RootLayout />,
    hydrateFallbackElement: <p>Loading...</p>,
    children: [
      {
        // Layout route without a path: the list with an Outlet for the details
        element: <CatalogPage />,
        loader: catalogLoader,
        shouldRevalidate: shouldRevalidateList,
        errorElement: <CatalogError />,
        children: [
          {
            index: true,
            element: <DetailsPanel />,
            loader: detailsLoader,
            errorElement: <DetailsError />,
          },
        ],
      },
      { path: 'about', element: <AboutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
