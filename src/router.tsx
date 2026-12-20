import { createBrowserRouter } from 'react-router';
import Layout from './components/Layout/Layout';

export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [],
  },
];

export const router = createBrowserRouter(routes);
