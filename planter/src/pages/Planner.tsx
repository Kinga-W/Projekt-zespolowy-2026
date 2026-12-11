import useGardens from '@/hooks/useGardens';
import Garden from './planner/Garden';
import "@/styles/planner-style.css";

export default function Planner() {
  const {
    gardens,
    error,
    loading,
    addGarden,
  } = useGardens();

  function createNewGarden() {
    const height = 5;
    const width = 5;

    const newGarden = {
      id: Date.now(),
      name: 'current',
      height,
      width,
      data: Array.from(
        { length: height },
        () => Array(width).fill(null)
      ),
    };

    addGarden(newGarden);
  }

  return (
    <main>
      <div className="planner">
      <h2>Planner ogródka</h2>
        {loading ? (
          <p>Ładowanie ogródków...</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : gardens.length > 0 ? (
          <Garden gardens={gardens} />
        ) : (
          <p className="no-gardens">
            <button
              className="createNewGarden"
              onClick={createNewGarden}
            >
              Stwórz nowy ogródek
            </button>
          </p>
        )}
      </div>
    </main>
  );
}
