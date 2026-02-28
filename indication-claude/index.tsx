import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppLayout } from '../components/AppLayout';
import { HomePage } from '../pages/HomePage';
import { ProfilePage } from '../pages/ProfilePage';
import { LivePage } from '../pages/LivePage';
import { MessagesPage } from '../pages/MessagesPage';
import { CreditsPage } from '../pages/CreditsPage';
import { NotFoundPage } from '../pages/NotFoundPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,          // Sidebar + Header + ChatSidebar persistent
    children: [
      { index: true,           element: <HomePage /> },
      { path: 'profile/:username', element: <ProfilePage /> },
      { path: 'live/:id',      element: <LivePage /> },
      { path: 'messages',      element: <MessagesPage /> },
      { path: 'messages/:userId', element: <MessagesPage /> },
      { path: 'credits',       element: <CreditsPage /> },
      { path: '*',             element: <NotFoundPage /> },
    ],
  },
]);

export const AppRouter = () => <RouterProvider router={router} />;
