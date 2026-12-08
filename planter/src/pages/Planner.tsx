import useGardens from '@/hooks/useGardens';

export default function Planner() {
  const { gardens, error, loading } = useGardens();

  return (
    <main>
      <div className="planner">
        {loading ? (
          <p>Ładowanie ogródków...</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : gardens.length > 0 ? (
          <ol>
            {gardens.map((garden) => (
              <li key={garden.id}>
                {garden.data.join(', ')}
              </li>
            ))}
          </ol>
        ) : (
          <p className="no-gardens">
            Nie znaleziono zapisanych ogródków.
          </p>
        )}
      </div>
    </main>
  );
}
