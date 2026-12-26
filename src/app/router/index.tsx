import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { HomePage } from '../../pages/home/Home.page';
import { ErrorPage } from '../../pages/error/Error.page';

const router = createBrowserRouter([
  { 
    path: '/', 
    element: <HomePage />,
    errorElement: <ErrorPage /> 
  },
  { 
    path: '/galeria', 
    lazy: async () => ({
      Component: (await import('../../pages/gallery/Gallery.page')).GalleryPage,
    }),
    hydrateFallbackElement: <p role="status" className="p-8">A carregar…</p>,
    errorElement: <ErrorPage /> 
  },
  { 
    path: '/paroquias', 
    lazy: async () => ({
      Component: (await import('../../pages/parishes/Parishes.page')).ParishesPage,
    }),
    hydrateFallbackElement: <p role="status" className="p-8">A carregar…</p>,
    errorElement: <ErrorPage /> 
  },
  { 
    path: '/calendario', 
    lazy: async () => ({
      Component: (await import('../../pages/calendar/Calendar.page')).CalendarPage,
    }),
    hydrateFallbackElement: <p role="status" className="p-8">A carregar…</p>,
    errorElement: <ErrorPage /> 
  },
  { 
    path: '/ministerios', 
    lazy: async () => ({
      Component: (await import('../../pages/ministries/Ministries.page')).MinistriesPage,
    }),
    hydrateFallbackElement: <p role="status" className="p-8">A carregar…</p>,
    errorElement: <ErrorPage /> 
  },
  { 
    path: '/termos', 
    lazy: async () => ({
      Component: (await import('../../pages/termo/Termos.page')).TermosPage,
    }),
    hydrateFallbackElement: <p role="status" className="p-8">A carregar…</p>,
    errorElement: <ErrorPage /> 
  },
  { 
    path: '/privacidade', 
    lazy: async () => ({
      Component: (await import('../../pages/privacity/Privacity.page')).PrivacityPage,
    }),
    hydrateFallbackElement: <p role="status" className="p-8">A carregar…</p>,
    errorElement: <ErrorPage /> 
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
