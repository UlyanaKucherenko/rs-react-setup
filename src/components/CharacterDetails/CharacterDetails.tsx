import { useParams } from 'react-router';

export default function CharacterDetails() {
  const { id } = useParams();

  return (
    <aside>
      <h3>Character id={id}</h3>
    </aside>
  );
}
