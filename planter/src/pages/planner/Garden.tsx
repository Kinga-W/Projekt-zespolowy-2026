
import { useState } from 'react';

import type { Garden as GardenType } from '@/hooks/useGardens';
import type { Plant as PlantType } from '@/hooks/usePlantWindowData';

import GardenGrid from './GardenGrid';

type Position = {
  row: number;
  col: number;
};

type Props = {
  gardens: GardenType[];
  onRename: (id: number, name: string) => void;
  onResize: (
    id: number,
    height: number,
    width: number
  ) => void;
  onRemove: (id: number) => void;
  onPlantSelect: (
    id: number,
    position: Position,
    plant: PlantType
  ) => void;
  onPlantRemove: (id: number, position: Position) => void;
  onPlantMove: (
    id: number,
    source: Position,
    destination: Position
  ) => void;
};

export default function Garden({
  gardens,
  onRename,
  onResize,
  onRemove,
  onPlantSelect,
  onPlantRemove,
  onPlantMove,
}: Props) {
  const [dimensions, setDimensions] = useState<
    Record<number, { height: string; width: string }>
  >({});

  const getDimensions = (garden: GardenType) =>
    dimensions[garden.id] ?? {
      height: String(garden.height),
      width: String(garden.width),
    };

  return (
    <div className="gardens-container">
      {gardens.map((garden) => {
        const size = getDimensions(garden);

        return (
          <section
            className="garden-section"
            key={garden.id}
          >
            <div className="garden-controls">
              <label>
                Nazwa ogródka
                <input
                  type="text"
                  value={garden.name}
                  onChange={(event) =>
                    onRename(garden.id, event.target.value)
                  }
                />
              </label>

              <div className="garden-size-controls">
                <label>
                  Wiersze
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={size.height}
                    onChange={(event) =>
                      setDimensions((previous) => ({
                        ...previous,
                        [garden.id]: {
                          ...size,
                          height: event.target.value,
                        },
                      }))
                    }
                  />
                </label>

                <label>
                  Kolumny
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={size.width}
                    onChange={(event) =>
                      setDimensions((previous) => ({
                        ...previous,
                        [garden.id]: {
                          ...size,
                          width: event.target.value,
                        },
                      }))
                    }
                  />
                </label>

                <button
                  type="button"
                  onClick={() =>
                    onResize(
                      garden.id,
                      Number(size.height),
                      Number(size.width)
                    )
                  }
                  disabled={
                    !Number.isInteger(Number(size.height)) ||
                    !Number.isInteger(Number(size.width)) ||
                    Number(size.height) < 1 ||
                    Number(size.width) < 1 ||
                    Number(size.height) > 50 ||
                    Number(size.width) > 50
                  }
                >
                  Zmień rozmiar
                </button>
              </div>

              <button
                type="button"
                className="delete-garden"
                onClick={() => {
                  if (
                    window.confirm(
                      `Czy na pewno usunąć ogródek "${garden.name}"?`
                    )
                  ) {
                    onRemove(garden.id);
                  }
                }}
              >
                Usuń ogródek
              </button>
            </div>

            <GardenGrid
              garden={garden}
              onPlantSelect={(position, plant) =>
                onPlantSelect(garden.id, position, plant)
              }
              onPlantRemove={(position) =>
                onPlantRemove(garden.id, position)
              }
              onPlantMove={(source, destination) =>
                onPlantMove(garden.id, source, destination)
              }
              style={{'--columns': garden.width,} as React.CSSProperties}
            />
          </section>
        );
      })}
    </div>
  );
}