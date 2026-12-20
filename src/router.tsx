import { createBrowserRouter } from 'react-router';
import Layout from './components/Layout/Layout';
import CharacterList from './components/CharacterList/CharacterList';
import CharacterDetails from './components/CharacterDetails/CharacterDetails';
import About from './components/About/About';
import NotFound from './components/NotFound/NotFound';
import ErrorMessage from './components/ErrorMessage/ErrorMessage';
import { characterListLoader } from './components/CharacterList/characterListLoader';
import { characterDetailsLoader } from './components/CharacterDetails/characterDetailsLoader';

export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        loader: characterListLoader,
        element: <CharacterList />,
        errorElement: (
          <ErrorMessage message="Could not load the characters. Please try again later." />
        ),
        children: [
          {
            path: 'character/:id',
            loader: characterDetailsLoader,
            errorElement: (
              <ErrorMessage message="Could not load the character. Please try again later." />
            ),
            element: <CharacterDetails />,
          },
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
