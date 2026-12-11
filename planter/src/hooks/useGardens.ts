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

export default function useGardens() {
  const [gardens, setGardens] = useState<Garden[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const activeGardens = StorageUtility.getItem<Garden[]>(
        StorageKeys.ACTIVE_GARDENS
      );

      setGardens(activeGardens ?? []);
    } catch (err) {
      setError('Nie udało się pobrać ogródków.');
    } finally {
      setLoading(false);
    }
  }, []);


  // zapis ogródków do stanu i localstorage
  const saveGardens = useCallback((updatedGardens: Garden[]) => {
    setGardens(updatedGardens);

    StorageUtility.setItem(
      StorageKeys.ACTIVE_GARDENS,
      updatedGardens
    );
  }, []);

  // dodawanie ogródka
  
  const addGarden = useCallback((garden: Garden) => {
    setGardens((prevGardens) => {
      const updatedGardens = [...prevGardens, garden];

      StorageUtility.setItem(
        StorageKeys.ACTIVE_GARDENS,
        updatedGardens
      );

      return updatedGardens;
    });
  }, []);


  // usuwanie ogródka
  const removeGarden = useCallback((id: number) => {
    setGardens((prevGardens) => {
      const updatedGardens = prevGardens.filter(
        (garden) => garden.id !== id
      );

      StorageUtility.setItem(
        StorageKeys.ACTIVE_GARDENS,
        updatedGardens
      );

      return updatedGardens;
    });
  }, []);

  // edycja ogródka
  const updateGarden = useCallback(
    (id: number, updatedGarden: Partial<Omit<Garden, 'id'>>) => {
      setGardens((prevGardens) => {
        const updatedGardens = prevGardens.map((garden) =>
          garden.id === id
            ? { ...garden, ...updatedGarden }
            : garden
        );

        StorageUtility.setItem(
          StorageKeys.ACTIVE_GARDENS,
          updatedGardens
        );

        return updatedGardens;
      });
    },
    []
  );

  return {
    gardens,
    error,
    loading,
    addGarden,
    removeGarden,
    updateGarden,
  };
}