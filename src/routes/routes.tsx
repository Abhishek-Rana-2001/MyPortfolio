import AppLayout from '@/AppLayout';
import ErrorPage from '@/pages/ErrorPage';
import Home from '@/pages/Home';
import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router';

const Login = lazy(() => import('@/pages/auth/Login'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: '/login',
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <Login />
          </Suspense>
        ),
      },
    ],
  },
]);
