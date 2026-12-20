import { useRouteError } from 'react-router';

interface ErrorMessageProps {
  message: string;
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  const error = useRouteError();
  const details = error instanceof Error ? error.message : 'Unknown error';

  return (
    <div role="alert">
      <p>{message}</p>
      <p>{details}</p>
    </div>
  );
}
