export function cleanSearchParam(url: URL): void {
  const search = url.searchParams.get('search');

  if (search === null) {
    return;
  }

  const trimmed = search.trim();

  if (trimmed === '') {
    url.searchParams.delete('search');
    return;
  }

  if (trimmed !== search) {
    url.searchParams.set('search', trimmed);
  }
}
