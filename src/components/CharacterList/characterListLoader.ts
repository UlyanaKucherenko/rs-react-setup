import { redirect, type LoaderFunctionArgs } from 'react-router';
import { getCharacters } from '../../api';
import { cleanSearchParam } from './cleanSearchParam';

function redirectToFirstPage(url: URL): never {
  url.searchParams.set('page', '1');
  throw redirect(url.pathname + url.search);
}

export async function characterListLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const originalSearch = url.search;

  const pageParam = url.searchParams.get('page');
  if (!pageParam || !/^[1-9]\d*$/u.test(pageParam)) {
    url.searchParams.set('page', '1');
  }

  cleanSearchParam(url);

  if (url.search !== originalSearch) {
    throw redirect(url.pathname + url.search);
  }

  const page = Number(url.searchParams.get('page'));
  const search = url.searchParams.get('search') ?? '';
  const data = await getCharacters(page, search);

  if (data.results.length === 0 && page > 1) {
    redirectToFirstPage(url);
  }

  return data;
}
