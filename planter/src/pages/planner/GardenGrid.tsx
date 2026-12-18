import { useState } from 'react';
import type { Garden as GardenType } from '@/hooks/useGardens';
import type { Plant as PlantType } from '@/hooks/usePlantWindowData';

import PlantInGarden from './PlantInGarden';
import PlantList from './PlantList';

type Props = {
  garden: GardenType;
  onPlantSelect: (
    rowIndex: number,
    colIndex: number,
    plant: PlantType
  ) => void;
};

export default function GardenGrid({
  garden,
  onPlantSelect,
}: Props) {
  const [selectedPosition, setSelectedPosition] = useState<{
    row: number;
    col: number;
  } | null>(null);

  const handlePlantSelect = (plant: PlantType) => {
    if (!selectedPosition) return;

    onPlantSelect(
      selectedPosition.row,
      selectedPosition.col,
      plant
    );

    setSelectedPosition(null);
  };

  return (
    <>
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
                  type="button"
                  className="empty-tile"
                  aria-label={`Add plant at row ${rowIndex + 1}, column ${colIndex + 1}`}
                  onClick={() =>
                    setSelectedPosition({
                      row: rowIndex,
                      col: colIndex,
                    })
                  }
                >
                  +
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {selectedPosition !== null && (
        <PlantList
          onClose={() => setSelectedPosition(null)}
          onSelect={handlePlantSelect}
        />
      )}
    </>
  );
}