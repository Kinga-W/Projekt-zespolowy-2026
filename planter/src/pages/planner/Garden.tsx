import { useEffect, useState } from 'react';

import type { Garden as GardenType } from '@/hooks/useGardens';
import type { Plant as PlantType } from '@/hooks/usePlantWindowData';

import GardenGrid from './GardenGrid';

type Props = {
  gardens: GardenType[];
};

export default function Garden({ gardens }: Props) {
  const [gardenList, setGardenList] = useState(gardens);

  // Synchronize with updated garden data received from the parent.
  useEffect(() => {
    setGardenList(gardens);
  }, [gardens]);

  const handlePlantSelect = (
    gardenId: GardenType['id'],
    rowIndex: number,
    colIndex: number,
    plant: PlantType
  ) => {
    setGardenList((currentGardens) =>
      currentGardens.map((garden) => {
        if (garden.id !== gardenId) {
          return garden;
        }

        const updatedData = garden.data.map((row, currentRow) =>
          currentRow === rowIndex
            ? row.map((cell, currentCol) =>
                currentCol === colIndex ? plant : cell
              )
            : row
        );

        return {
          ...garden,
          data: updatedData,
        };
      })
    );
  };

  return (
    <div className="gardens-container">
      {gardenList.map((garden) => (
        <section className="garden-section" key={garden.id}>
          <GardenGrid
            garden={garden}
            onPlantSelect={(rowIndex, colIndex, plant) =>
              handlePlantSelect(
                garden.id,
                rowIndex,
                colIndex,
                plant
              )
            }
          />
        </section>
      ))}
    </div>
  );
}