
import { useState } from 'react';
import type { DragEvent } from 'react';

import type { Garden as GardenType } from '@/hooks/useGardens';
import type { Plant as PlantType } from '@/hooks/usePlantWindowData';

import PlantInGarden from './PlantInGarden';
import PlantList from './PlantList';

type Position = {
  row: number;
  col: number;
};

type Props = {
  garden: GardenType;
  onPlantSelect: (position: Position, plant: PlantType) => void;
  onPlantRemove: (position: Position) => void;
  onPlantMove: (source: Position, destination: Position) => void;
};

export default function GardenGrid({
  garden,
  onPlantSelect,
  onPlantRemove,
  onPlantMove,
}: Props) {
  const [selectedPosition, setSelectedPosition] =
    useState<Position | null>(null);

  const [draggedPosition, setDraggedPosition] =
    useState<Position | null>(null);

  const handlePlantSelect = (plant: PlantType) => {
    if (!selectedPosition) return;

    onPlantSelect(selectedPosition, plant);
    setSelectedPosition(null);
  };

  const handleDrop = (
    event: DragEvent<HTMLDivElement>,
    destination: Position
  ) => {
    event.preventDefault();

    const transferData = event.dataTransfer.getData('text/plain');

    let source = draggedPosition;

    if (transferData) {
      const [row, col] = transferData.split(',').map(Number);

      if (Number.isInteger(row) && Number.isInteger(col)) {
        source = { row, col };
      }
    }

    if (!source) return;

    if (
      source.row === destination.row &&
      source.col === destination.col
    ) {
      setDraggedPosition(null);
      return;
    }

    onPlantMove(source, destination);
    setDraggedPosition(null);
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
          row.map((plant, colIndex) => {
            const position = {
              row: rowIndex,
              col: colIndex,
            };

            return (
              <div
                className="garden-tile"
                key={`${rowIndex}-${colIndex}`}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => handleDrop(event, position)}
              >
                {plant ? (
                  <div
                    className="occupied-tile"
                    onClick={() => setSelectedPosition(position)}
                    title="Kliknij, aby podmienić roślinę"
                  >
                    <PlantInGarden
                      plant={plant}
                      onRemove={() => onPlantRemove(position)}
                      onDragStart={(event) => {
                        event.dataTransfer.effectAllowed = 'move';
                        event.dataTransfer.setData(
                          'text/plain',
                          `${rowIndex},${colIndex}`
                        );
                        setDraggedPosition(position);
                      }}
                      onDragEnd={() => {
                        setDraggedPosition(null);
                      }}
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    className="empty-tile"
                    aria-label={`Dodaj roślinę: rząd ${rowIndex + 1}, kolumna ${colIndex + 1}`}
                    onClick={() => setSelectedPosition(position)}
                  >
                    +
                  </button>
                )}
              </div>
            );
          })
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
