import type { LoaderFunctionArgs } from 'react-router';
import { getCharacters } from '../../api';

export function characterListLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get('page')) || 1;
  const search = url.searchParams.get('search') ?? '';

  return getCharacters(page, search);
}
