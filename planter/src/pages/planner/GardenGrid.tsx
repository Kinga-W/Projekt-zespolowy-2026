
import type { Garden as GardenType } from '@/hooks/useGardens';
import PlantInGarden from './PlantInGarden';

type Props = {
  garden: GardenType;
};

export default function GardenGrid({ garden }: Props) {
  return (
    <div
      className="garden-grid"
      style={{
        gridTemplateColumns: `repeat(${garden.width}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${garden.height}, minmax(0, 1fr))`,
      }}
    >
      {garden.data.map((row, rowIndex) =>
        row.map((plant, colIndex) => (
          <div
            className="garden-tile"
            key={`${rowIndex}-${colIndex}`}
          >
            {plant ? (
              <PlantInGarden plant={plant} />
            ) : (
              <button
                className="empty-tile"
                aria-label={`Add plant at row ${rowIndex + 1}, column ${colIndex + 1}`}
                onClick={() => {
                  console.log('Selected:', rowIndex, colIndex);
                }}
              >
                +
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}
