import { redirect, type LoaderFunctionArgs } from 'react-router';
import { getCharacters } from '../../api';

function redirectToFirstPage(url: URL): never {
  url.searchParams.set('page', '1');
  throw redirect(url.pathname + url.search);
}

export async function characterListLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const pageParam = url.searchParams.get('page');

  if (!pageParam || !/^[1-9]\d*$/u.test(pageParam)) {
    redirectToFirstPage(url);
  }

  const page = Number(pageParam);
  const search = url.searchParams.get('search') ?? '';
  const data = await getCharacters(page, search);

  if (data.results.length === 0 && page > 1) {
    redirectToFirstPage(url);
  }

  return data;
}
