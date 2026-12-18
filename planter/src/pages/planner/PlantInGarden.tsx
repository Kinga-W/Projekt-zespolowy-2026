
import type { DragEvent } from 'react';
import type { Plant as PlantType } from '@/hooks/usePlantWindowData';

type Props = {
  plant: PlantType;
  onRemove: () => void;
  onDragStart: (event: DragEvent<HTMLDivElement>) => void;
  onDragEnd: () => void;
};

export default function PlantInGarden({
  plant,
  onRemove,
  onDragStart,
  onDragEnd,
}: Props) {
  const path = '/catalog-photos/';

  return (
    <div
      className="plant"
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      title="Przeciągnij, aby przenieść roślinę"
    >
      <img
        src={path + plant.url}
        title={plant.name}
        alt={plant.name}
        draggable={false}
      />

      <button
        type="button"
        className="remove-plant"
        aria-label={`Usuń ${plant.name} z ogródka`}
        title="Usuń roślinę"
        draggable={false}
        onMouseDown={(event) => event.stopPropagation()}
        onDragStart={(event) => event.preventDefault()}
        onClick={(event) => {
          event.stopPropagation();
          onRemove();
        }}
      >
        ×
      </button>
    </div>
  );
}
