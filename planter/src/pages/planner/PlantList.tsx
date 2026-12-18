import { useState, useEffect, useRef } from 'react';
import type { MouseEvent } from 'react';
import PlantSearch from '@/pages/catalog/PlantSearch';
import type { Plant } from '@/hooks/usePlantWindowData';
import usePlantSimple from '@/hooks/usePlantWindowData';

type Props = {
  onClose: () => void;
  onSelect: (plant: Plant) => void;
};

export default function PlantList({ onClose, onSelect }: Props) {
  const path = '/catalog-photos/';

  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const { plants, error, loading } = usePlantSimple();
  const [keyword, setKeyword] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    closeButtonRef.current?.focus();

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  const normalizedKeyword = keyword.trim().toLowerCase();

  const filteredPlants = (plants ?? []).filter((plant) =>
    plant.name.toLowerCase().includes(normalizedKeyword) ||
    (plant.name_lac ?? '').toLowerCase().includes(normalizedKeyword)
  );

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  const handleSelect = (plant: Plant) => {
    onSelect(plant);
    onClose();
  };

  if (error) {
    console.error(error);
  }

  return (
    <dialog
      ref={dialogRef}
      className="plant-list-popup"
      onClick={handleBackdropClick}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="plant-list-header">
        <div className="searchbar">
          <PlantSearch
            placeholder="Szukaj..."
            keyword={keyword}
            setKeyword={setKeyword}
          />
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          className="close-button"
          onClick={onClose}
          aria-label="Zamknij katalog"
        >
          ×
        </button>
      </div>

      {loading ? (
        <p>Ładowanie roślin...</p>
      ) : filteredPlants.length > 0 ? (
        <div className="plant-list-container">
          {filteredPlants.map((plant, index) => (
            <button
              type="button"
              className="plant-popup"
              key={`${plant.url}-${index}`}
              onClick={() => handleSelect(plant)}
            >
              <img
                src={path + plant.url}
                alt={plant.name}
              />
              <h3>{plant.name}</h3>
            </button>
          ))}
        </div>
      ) : (
        <p className="no-plant">
          Poszukiwanej rośliny nie ma w katalogu.
        </p>
      )}
    </dialog>
  );
}