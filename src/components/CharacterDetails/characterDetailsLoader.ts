import type { LoaderFunctionArgs } from 'react-router';
import { getCharacter } from '../../api';

export function characterDetailsLoader({ params }: LoaderFunctionArgs) {
  if (!params.id || !/^[1-9]\d*$/u.test(params.id)) {
    return null;
  }

  return getCharacter(Number(params.id));
}
