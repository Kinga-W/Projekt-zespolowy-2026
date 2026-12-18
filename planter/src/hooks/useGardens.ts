import { useState, useEffect, useCallback } from 'react';
import type { Plant } from '@/hooks/usePlantWindowData';
import { StorageUtility, StorageKeys } from '@/utils/storage_utility';

export type Garden = {
  id: number;
  name: string;
  height: number;
  width: number;
  data: (Plant | null)[][];
};

type Position = {
  row: number;
  col: number;
};

function createEmptyGrid(
  height: number,
  width: number
): (Plant | null)[][] {
  return Array.from(
    { length: height },
    () => Array<Plant | null>(width).fill(null)
  );
}

function normalizeGarden(garden: Garden): Garden {
  const height = Math.max(1, Math.floor(garden.height));
  const width = Math.max(1, Math.floor(garden.width));

  const data = createEmptyGrid(height, width);

  garden.data?.forEach((row, rowIndex) => {
    row?.forEach((plant, colIndex) => {
      if (rowIndex < height && colIndex < width) {
        data[rowIndex][colIndex] = plant;
      }
    });
  });

  return {
    ...garden,
    height,
    width,
    data,
  };
}

export default function useGardens() {
  const [gardens, setGardens] = useState<Garden[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Odczyt ogródków przy uruchomieniu aplikacji.
  useEffect(() => {
    try {
      const storedGardens =
        StorageUtility.getItem<Garden[]>(
          StorageKeys.ACTIVE_GARDENS
        );

      setGardens(
        Array.isArray(storedGardens)
          ? storedGardens.map(normalizeGarden)
          : []
      );
    } catch {
      setError('Nie udało się pobrać ogródków.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Automatyczny zapis po każdej zmianie.
  useEffect(() => {
    if (loading) return;

    try {
      StorageUtility.setItem(
        StorageKeys.ACTIVE_GARDENS,
        gardens
      );
      setError(null);
    } catch {
      setError('Nie udało się zapisać ogródków.');
    }
  }, [gardens, loading]);

  // Tworzenie ogródka.
  const addGarden = useCallback(
    (height = 5, width = 5) => {
      const safeHeight = Math.max(1, Math.floor(height));
      const safeWidth = Math.max(1, Math.floor(width));

      const newGarden: Garden = {
        id: Date.now() + Math.floor(Math.random() * 1000),
        name: `Ogródek ${Date.now()}`,
        height: safeHeight,
        width: safeWidth,
        data: createEmptyGrid(safeHeight, safeWidth),
      };

      setGardens((previous) => [...previous, newGarden]);

      return newGarden;
    },
    []
  );

  // Usuwanie całego ogródka.
  const removeGarden = useCallback((id: number) => {
    setGardens((previous) =>
      previous.filter((garden) => garden.id !== id)
    );
  }, []);

  // Zmiana nazwy.
  const renameGarden = useCallback(
    (id: number, name: string) => {
      const normalizedName = name.trim();

      if (!normalizedName) return;

      setGardens((previous) =>
        previous.map((garden) =>
          garden.id === id
            ? { ...garden, name: normalizedName }
            : garden
        )
      );
    },
    []
  );

  // Zmiana rozmiaru siatki.
  // Rośliny poza nowym obszarem zostają usunięte.
  const resizeGarden = useCallback(
    (id: number, height: number, width: number) => {
      const safeHeight = Math.max(1, Math.min(50, Math.floor(height)));
      const safeWidth = Math.max(1, Math.min(50, Math.floor(width)));

      setGardens((previous) =>
        previous.map((garden) => {
          if (garden.id !== id) return garden;

          const updatedData = createEmptyGrid(
            safeHeight,
            safeWidth
          );

          garden.data.forEach((row, rowIndex) => {
            row.forEach((plant, colIndex) => {
              if (
                rowIndex < safeHeight &&
                colIndex < safeWidth
              ) {
                updatedData[rowIndex][colIndex] = plant;
              }
            });
          });

          return {
            ...garden,
            height: safeHeight,
            width: safeWidth,
            data: updatedData,
          };
        })
      );
    },
    []
  );

  // Dodawanie lub zastępowanie rośliny.
  const updatePlant = useCallback(
    (id: number, position: Position, plant: Plant | null) => {
      setGardens((previous) =>
        previous.map((garden) => {
          if (garden.id !== id) return garden;

          const updatedData = garden.data.map((row) =>
            [...row]
          );

          if (
            !updatedData[position.row] ||
            position.col < 0 ||
            position.col >= garden.width
          ) {
            return garden;
          }

          updatedData[position.row][position.col] = plant;

          return {
            ...garden,
            data: updatedData,
          };
        })
      );
    },
    []
  );

  // Przenoszenie lub zamiana roślin między polami.
  const movePlant = useCallback(
    (
      id: number,
      source: Position,
      destination: Position
    ) => {
      setGardens((previous) =>
        previous.map((garden) => {
          if (garden.id !== id) return garden;

          const updatedData = garden.data.map((row) => [
            ...row,
          ]);

          const sourceRow = updatedData[source.row];
          const destinationRow = updatedData[destination.row];

          if (
            !sourceRow ||
            !destinationRow ||
            source.col < 0 ||
            source.col >= garden.width ||
            destination.col < 0 ||
            destination.col >= garden.width
          ) {
            return garden;
          }

          if (
            source.row === destination.row &&
            source.col === destination.col
          ) {
            return garden;
          }

          const sourcePlant = sourceRow[source.col];

          if (!sourcePlant) return garden;

          const destinationPlant =
            destinationRow[destination.col];

          destinationRow[destination.col] = sourcePlant;
          sourceRow[source.col] = destinationPlant;

          return {
            ...garden,
            data: updatedData,
          };
        })
      );
    },
    []
  );

  return {
    gardens,
    error,
    loading,
    addGarden,
    removeGarden,
    renameGarden,
    resizeGarden,
    updatePlant,
    movePlant,
  };
}
