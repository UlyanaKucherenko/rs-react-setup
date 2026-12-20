import { createBrowserRouter } from 'react-router';
import Layout from './components/Layout/Layout';
import CharacterList from './components/CharacterList/CharacterList';
import CharacterDetails from './components/CharacterDetails/CharacterDetails';
import About from './components/About/About';
import NotFound from './components/NotFound/NotFound';

export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        element: <CharacterList />,
        children: [
          { path: 'character/:id', element: <CharacterDetails /> },
          { index: true, element: <p>Select a character to see details</p> },
        ],
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
