import useGardens from '@/hooks/useGardens';
import Garden from './planner/Garden';
import "@/styles/planner-popup-style.css";
import '@/styles/planner-style.css';

export default function Planner() {
  const {
    gardens,
    error,
    loading,
    addGarden,
    removeGarden,
    renameGarden,
    resizeGarden,
    updatePlant,
    movePlant,
  } = useGardens();

  const createNewGarden = () => {
    if (gardens.length === 0){
      addGarden(5, 5);
    }
  };



  return (
    <main>
      <div className="planner">
        <h2>Planner ogródka</h2>

        {loading ? (
          <p>Ładowanie ogródków...</p>
        ) : (
          <>
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}

            {gardens.length === 0 && (
              <button
                type="button"
                className="createNewGarden"
                onClick={createNewGarden}
              >
                + Stwórz nowy ogródek
              </button>
            )}

            {gardens.length > 0 ? (
              <Garden
                gardens={gardens}
                onRename={renameGarden}
                onResize={resizeGarden}
                onRemove={removeGarden}
                onPlantSelect={(id, position, plant) =>
                  updatePlant(id, position, plant)
                }
                onPlantRemove={(id, position) =>
                  updatePlant(id, position, null)
                }
                onPlantMove={(id, source, destination) =>
                  movePlant(id, source, destination)
                }
              />
            ) : (
              <p className="no-gardens">
                Nie masz jeszcze żadnego ogródka.
                Stwórz pierwszy ogródek!
              </p>
            )}
          </>
        )}
      </div>
    </main>
  );
}
